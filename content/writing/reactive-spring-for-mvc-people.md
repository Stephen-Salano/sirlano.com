---
title: Reactive Spring for people who think in MVC
description: I learned Reactor while building DepSight4J+'s dependency resolver. If you already know Spring MVC and Java Streams, you know more of it than you think.
date: 2026-12-05
tags: [Spring, Reactor, Java]
project: depsight4j
draft: true
---

<!-- DRAFT by Claude from your "Reactive Spring Basics" note and DepSight's BfsResolver and AnalysisOrchestrator. Rewrite in your own words before setting draft: false. -->

DepSight4J+ resolves a `pom.xml` by fetching POM files from Maven Central, level by level, until it has the whole dependency tree. That's hundreds of HTTP calls for one analysis. Doing them one at a time with `RestTemplate` would be the obvious first version, and the wrong one.

This is the mental model that got me from "MVC developer" to "comfortable with Reactor".

## The problem reactive solves

Say three dependencies need their POMs, and each request takes a second. Blocking code does this:

```text
fetch spring-boot   (wait 1s)
fetch jackson       (wait 1s)
fetch lombok        (wait 1s)
                    = 3s, and the thread did nothing the whole time
```

The CPU isn't busy. The thread is parked, waiting on the network. Reactive code starts all three, then handles each response as it lands:

```text
spring-boot ──┐
jackson     ──┼── all in flight
lombok      ──┘
"jackson finished, process it." "lombok finished..."
```

Reactive isn't about shorter code. It's about not wasting threads while you wait for I/O.

## Mono and Flux are containers for later

- `Mono<T>` is zero or one value that will arrive *eventually*. Think `Optional<T>`, but in the future.
- `Flux<T>` is many values arriving over time. Think `List<T>`, but streamed.

The word that matters is *eventually*. A `Mono<String>` from WebClient doesn't hold the XML. It's a description of how to get it.

## You already know the operators

If you've written Java Streams, Reactor will look familiar. That was deliberate.

```java
// Streams
employees.stream()
    .filter(e -> e.active())
    .map(Employee::name)
    .toList();

// Reactor
Flux.fromIterable(employees)
    .filter(e -> e.active())
    .map(Employee::name)
    .collectList();   // Mono<List<String>>
```

## map vs flatMap, the one that matters

`map` transforms a value into another value. `flatMap` is for when your function returns *another* `Mono` or `Flux`, like an HTTP call. Use `map` there and you get a `Mono<Mono<T>>`, which nobody wants.

This is the heart of DepSight's resolver, trimmed down:

```java
public Mono<ResolutionResult> resolve(List<ParsedDependency> directDeps, int maxDepth) {
    return Flux.fromIterable(directDeps)
        .flatMap(dep -> resolveNode(dep, 0, maxDepth))   // each call returns a Mono
        .collectList()                                     // Flux<Node> -> Mono<List<Node>>
        .timeout(Duration.ofSeconds(15))                   // the whole analysis, not each call
        .map(tree -> new ResolutionResult(tree));
}
```

`flatMap` subscribes to every inner `Mono` without waiting for the previous one, which is exactly the "all in flight" picture above. `resolveNode` does the same thing one level down for each POM's children, so the whole tree is fetched concurrently.

## Combining independent work: zip

After resolution, DepSight needs JAR sizes and vulnerabilities for every dependency. They don't depend on each other, so they run side by side and meet at the end:

```java
Mono<Map<String, Long>> sizes = jarSizeFetcher.fetchJarSizes(flattened);
Mono<Map<String, List<VulnerabilityResult>>> vulns = vulnerabilityFetcher.fetchVulnerabilities(flattened);

return Mono.zip(sizes, vulns).map(tuple -> buildResult(tuple.getT1(), tuple.getT2()));
```

`zip` waits for both, then hands you the pair. In MVC terms: two `CompletableFuture`s and `thenCombine`, without the ceremony.

## Things that tripped me up

<!-- TODO(Stephen): add your own. These are suggestions from the code. -->

- **Nothing happens until something subscribes.** Building a `Mono` chain does no work. Spring subscribes for you when the chain reaches the framework.
- **Errors are values in the stream.** A failed lookup shouldn't sink a 300-call analysis, so DepSight uses `onErrorResume` per call to turn one failure into "no data" for that item.
- **Shared state needs care.** Inner calls run concurrently, so anything they share has to be safe to touch from several threads at once.

## Where to start

You don't need to rewrite an MVC app to get this. DepSight is a Spring MVC application that uses WebClient where it talks to the network. Start there: one slow, I/O-heavy path, `flatMap` instead of a loop, and a timeout on the whole thing.
