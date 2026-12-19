---
id: lang-ruby
title: Ruby
category: languages
tags: [ruby, bundler, rspec, rubocop, rails, scripting]
summary: Write idiomatic Ruby 3.3+ scripts, gems and Rails code with Bundler, RSpec, RuboCop and pattern matching.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Ruby

**Use when:** working on Ruby scripts, gems, Rails apps, Jekyll sites or tooling like Fastlane and Homebrew formulas.

## Quick start
```bash
# (ask first) install a version manager and Ruby
brew install rbenv ruby-build && rbenv install 3.3.6    # macOS / Linux
winget install RubyInstallerTeam.RubyWithDevKit.3.3     # Windows
bundle init
bundle add rspec rubocop --group development    # (ask first)
bundle exec rspec --init
bundle exec rspec
bundle exec rubocop -a
ruby -wc app.rb                                 # syntax check with warnings
```

## Snippet
```ruby
# frozen_string_literal: true

Order = Data.define(:id, :total, :status) do
  def paid? = status == :paid
end

def summarize(orders)
  orders
    .select(&:paid?)
    .group_by { |o| o.total >= 500 ? :big : :small }
    .transform_values { |list| list.sum(&:total) }
end

event = { status: "paid", total: 750 }
case event
in { status: "paid", total: Integer => t } if t > 500
  puts "big paid order: #{t}"
in { status: }
  puts "status #{status}"
end
```

## Core moves
- Add `# frozen_string_literal: true` at the top of files to avoid accidental string mutation.
- Use `Data.define` (3.2+) for immutable value objects and `Struct` for mutable ones.
- Lean on `Enumerable`: `map`, `select`, `each_with_object`, `sum`, `tally`, `group_by`, `each_slice`.
- Safe navigation `user&.email` and `fetch` with a default (`hash.fetch(:k, nil)`) instead of silent nils.
- Pattern matching with `case/in` for parsing hashes and JSON.
- Always run gems through `bundle exec` so versions match `Gemfile.lock`.
- RSpec: `describe`, `let`, `expect(x).to eq(y)`; keep one behaviour per example.

## Pitfalls
- macOS system Ruby is old and needs sudo for gems; use rbenv or mise.
- `and` and `or` have lower precedence than `=`; use `&&` and `||` in expressions.
- `NoMethodError` on nil is the classic crash; validate inputs at the edge.
- Rails: `params.permit` every field to avoid mass assignment; never interpolate into `where("...#{x}")`.
- Not committing `Gemfile.lock` for apps gives different gem versions per machine.

## Done when
- [ ] `bundle exec rspec` passes.
- [ ] `bundle exec rubocop` reports no offenses on changed files.
- [ ] `Gemfile.lock` committed and `bundle audit` (bundler-audit) is clean.
- [ ] Ruby version pinned in `.ruby-version`.
