---
id: lang-gdscript
title: GDScript (Godot)
category: languages
tags: [gdscript, godot, game-dev, signals, scenes, 2d]
summary: Build Godot 4 games in typed GDScript with scenes, signals, physics process, exports and headless tests and builds.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# GDScript (Godot)

**Use when:** making 2D or 3D games or interactive apps in Godot 4.x, porting Godot 3 scripts, or wiring scenes, signals and UI.

## Quick start
```bash
# (ask first) install: winget install GodotEngine.GodotEngine   /   brew install --cask godot
godot --version
godot --path . --editor                       # open project
godot --headless --path . --script res://tests/run_tests.gd
godot --headless --path . --export-release "Windows Desktop" build/game.exe   # needs export templates
```

## Snippet
```gdscript
# player.gd attached to a CharacterBody2D
class_name Player
extends CharacterBody2D

signal coins_changed(total: int)
signal died

@export var speed: float = 220.0
@export var jump_velocity: float = -420.0
@onready var sprite: AnimatedSprite2D = $AnimatedSprite2D

var coins: int = 0:
	set(value):
		coins = value
		coins_changed.emit(coins)

func _physics_process(delta: float) -> void:
	if not is_on_floor():
		velocity += get_gravity() * delta
	if Input.is_action_just_pressed("jump") and is_on_floor():
		velocity.y = jump_velocity
	var dir := Input.get_axis("move_left", "move_right")
	velocity.x = dir * speed if dir != 0.0 else move_toward(velocity.x, 0.0, speed)
	sprite.flip_h = dir < 0.0 if dir != 0.0 else sprite.flip_h
	sprite.play("run" if dir != 0.0 else "idle")
	move_and_slide()

func collect(amount: int = 1) -> void:
	coins += amount

func hit() -> void:
	died.emit()
	set_physics_process(false)
	await get_tree().create_timer(1.0).timeout
	get_tree().reload_current_scene()
```
```gdscript
# hud.gd: connect a signal in code
func _ready() -> void:
	var player: Player = %Player
	player.coins_changed.connect(func(total: int) -> void: $CoinLabel.text = str(total))
```

## Core moves
- Static typing everywhere (`var x: int`, `-> void`, `:=` inference); enable "untyped declaration" warnings in Project Settings.
- Movement and physics in `_physics_process(delta)`, visuals and input polling in `_process`.
- Communicate upward with signals (`signal x`, `x.emit()`, `node.x.connect(callable)`), downward with method calls.
- `@export` exposes tuned values to the inspector; `@onready` resolves child nodes when ready.
- Use unique names (`%Player`, set in the scene tree) instead of long `get_node("../../A/B")` paths.
- Define input actions in Project Settings > Input Map and read them with `Input.is_action_pressed`.
- Autoload singletons for global state (score, save system); save with `FileAccess` to `user://`.

## Pitfalls
- Godot 3 code fails in 4: `yield` is now `await`, `onready var` is `@onready`, `export` is `@export`, `KinematicBody2D` is `CharacterBody2D`, and `connect("sig", self, "fn")` is `sig.connect(fn)`.
- `queue_free()` instead of `free()` for nodes that may still be processing this frame.
- Mixing tabs and spaces in one file is a parse error; GDScript files usually use tabs.
- Moving physics bodies by setting `position` skips collision; use `move_and_slide` or forces.
- Exports fail without matching export templates installed for the exact Godot version.

## Done when
- [ ] Project opens with no script errors or typed warnings in the Output panel.
- [ ] Gameplay tested in the editor and in an exported build.
- [ ] Tests (GUT or gdUnit4) pass headless.
- [ ] No absolute node paths left that break when scenes are rearranged.
