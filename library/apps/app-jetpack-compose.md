---
id: app-jetpack-compose
title: Jetpack Compose
category: apps
tags: [android, kotlin, jetpack-compose, viewmodel, hilt]
summary: Build modern native Android apps in Kotlin with Jetpack Compose, Material 3, ViewModel and StateFlow, Hilt and Navigation, RTL ready.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Jetpack Compose

**Use when:** you want a fully native Android app with the latest platform features, Material You theming and the best performance on Android.

## Quick start
Android Studio, New Project, Empty Activity (Compose). Add Hilt, Retrofit or Ktor, Coil, Navigation Compose in `libs.versions.toml`.
```kotlin
@HiltViewModel
class CatalogViewModel @Inject constructor(private val repo: ProductRepository) : ViewModel() {
    private val _state = MutableStateFlow<UiState>(UiState.Loading)
    val state: StateFlow<UiState> = _state.asStateFlow()
    init { refresh() }
    fun refresh() = viewModelScope.launch {
        _state.value = runCatching { repo.products() }
            .fold({ UiState.Ready(it) }, { UiState.Error(it.message ?: "error") })
    }
}
sealed interface UiState { data object Loading : UiState; data class Ready(val items: List<Product>) : UiState; data class Error(val msg: String) : UiState }

@Composable
fun CatalogScreen(vm: CatalogViewModel = hiltViewModel(), onOpen: (String) -> Unit) {
    val state by vm.state.collectAsStateWithLifecycle()
    when (val s = state) {
        UiState.Loading -> Box(Modifier.fillMaxSize(), Alignment.Center) { CircularProgressIndicator() }
        is UiState.Error -> Text(stringResource(R.string.error_generic))
        is UiState.Ready -> LazyColumn(contentPadding = PaddingValues(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            items(s.items, key = { it.id }) { p ->
                ListItem(
                    headlineContent = { Text(p.name) },
                    supportingContent = { Text("%.2f ر.س".format(p.priceHalalas / 100.0)) },
                    leadingContent = { AsyncImage(model = p.image, contentDescription = null, modifier = Modifier.size(56.dp).clip(RoundedCornerShape(14.dp))) },
                    modifier = Modifier.clickable { onOpen(p.id) },
                )
            }
        }
    }
}
```
```bash
./gradlew lint testDebugUnitTest connectedDebugAndroidTest
./gradlew bundleRelease          # AAB for Play
```

## Core moves
- Unidirectional data flow: ViewModel exposes `StateFlow`, UI collects with `collectAsStateWithLifecycle`, events go up as lambdas.
- Stable keys in `LazyColumn` items; mark data classes `@Immutable` when Compose cannot infer stability.
- `android:supportsRtl="true"` in the manifest; use `start` and `end` padding; Compose mirrors `Row` automatically in RTL.
- Strings in `res/values/strings.xml` and `res/values-ar/strings.xml`; per-app language with `AppCompatDelegate.setApplicationLocales`.
- Hilt for DI, Room for local DB, DataStore for preferences, WorkManager for background sync.
- Baseline Profiles (`androidx.baselineprofile`) cut startup time 20 to 30 percent.
- R8 minify and shrink resources in release (`isMinifyEnabled = true`).

## Pitfalls
- Reading state too high causes whole-screen recomposition; defer reads with lambdas (`Modifier.offset { }`).
- Collecting flows with `collectAsState` ignores lifecycle and wastes battery.
- Missing R8 keep rules for reflection-based JSON (Gson); prefer kotlinx.serialization.

## Done when
- [ ] Lint and unit tests pass; UI test covers the main flow.
- [ ] Arabic layout mirrors and strings are translated.
- [ ] Release build is minified and runs without R8 crashes.
- [ ] Startup measured with Macrobenchmark and a Baseline Profile included.
