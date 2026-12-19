---
id: lang-groovy
title: Groovy
category: languages
tags: [groovy, jvm, gradle, jenkins, scripting, spock]
summary: Script the JVM with Groovy, write Gradle builds and Jenkins pipelines correctly, and test with Spock.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Groovy

**Use when:** editing `build.gradle` files, writing Jenkins pipelines, scripting JVM tasks, or
testing Java code with the Spock framework.

## Quick start
```bash
curl -s https://get.sdkman.io | bash && sdk install groovy   # (ask first)  Windows: scoop install groovy
groovy shop.groovy
groovyc Shop.groovy && java -cp ".:$GROOVY_HOME/lib/*" Shop
```
```groovy
@groovy.transform.Canonical
class Product { String name; BigDecimal price }

def items = [new Product('Oud', 250), new Product('Musk', 90), new Product('Amber', 140)]
def pricey = items.findAll { it.price > 100 }.sort { it.price }
pricey.each { println "${it.name.padRight(8)} ${it.price} SAR" }

def json = new groovy.json.JsonSlurper().parseText('{"store":"RiyadhShop","open":true}')
assert json.store == 'RiyadhShop'
println new groovy.json.JsonBuilder(items).toPrettyString()
```
```groovy
// Jenkinsfile (declarative)
pipeline {
  agent any
  stages {
    stage('Test') { steps { sh './gradlew test' } }
  }
  post { always { junit 'build/test-results/test/*.xml' } }
}
```

## Core moves
- Collections: `findAll`, `collect`, `inject`, `groupBy`, `each`; closures use `it` by default.
- GStrings interpolate with `"${expr}"`; single quotes are plain Java strings.
- Number literals with decimals are `BigDecimal` by default, good for money.
- `@CompileStatic` on hot or library classes for Java speed and compile-time type errors.
- Gradle: prefer the Kotlin DSL for new builds; in Groovy DSL use `tasks.register` not `task`.
- Jenkins: keep logic in `vars/` shared libraries; Jenkinsfile steps run in a CPS sandbox.
- Spock tests: `given:`/`when:`/`then:` blocks and `where:` data tables.

## Pitfalls
- Dynamic typing hides typos until runtime; add `@TypeChecked` or `@CompileStatic`.
- GString used as a Map key differs from a String key; call `.toString()`.
- Non-serializable objects (e.g. `Matcher`) in Jenkins pipelines break CPS; wrap with `@NonCPS`.
- `==` calls `equals` (or `compareTo`), not identity; use `.is()` for identity.

## Done when
- [ ] Scripts run with `groovy` without missing-property errors.
- [ ] Spock or JUnit tests pass in the Gradle build.
- [ ] Pipelines validated with the Jenkins linter before merging.
