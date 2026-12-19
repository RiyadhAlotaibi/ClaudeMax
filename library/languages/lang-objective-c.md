---
id: lang-objective-c
title: Objective-C
category: languages
tags: [objective-c, apple, foundation, arc, cocoa, swift-interop]
summary: Maintain and extend Objective-C code with ARC, Foundation collections, blocks, nullability annotations and clean Swift interop.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Objective-C

**Use when:** maintaining older iOS or macOS apps, bridging C/C++ libraries into Swift, or
reading Apple frameworks and SDK headers.

## Quick start
```bash
xcode-select --install                     # (ask first)
clang -fobjc-arc -Wall -framework Foundation main.m -o app && ./app
```
```objc
#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN
@interface Product : NSObject
@property (nonatomic, copy) NSString *name;
@property (nonatomic) double price;
- (instancetype)initWithName:(NSString *)name price:(double)price;
@end
NS_ASSUME_NONNULL_END

@implementation Product
- (instancetype)initWithName:(NSString *)name price:(double)price {
    if ((self = [super init])) { _name = [name copy]; _price = price; }
    return self;
}
@end

int main(void) {
    @autoreleasepool {
        NSArray<Product *> *items = @[[[Product alloc] initWithName:@"Oud" price:250],
                                      [[Product alloc] initWithName:@"Musk" price:90]];
        NSPredicate *expensive = [NSPredicate predicateWithFormat:@"price > 100"];
        for (Product *p in [items filteredArrayUsingPredicate:expensive])
            NSLog(@"%@ %.2f SAR", p.name, p.price);
    }
    return 0;
}
```

## Core moves
- Always compile with ARC (`-fobjc-arc`); never call `retain`/`release` in new code.
- Declare string and block properties `copy`, delegates `weak`.
- Use lightweight generics (`NSArray<Product *> *`) and `NS_ASSUME_NONNULL_BEGIN` so Swift sees real types.
- Blocks: `__weak typeof(self) weakSelf = self;` before capturing `self` in a stored block.
- Swift interop: expose headers via the bridging header; mark Swift classes `@objc` to call them back.
- Errors follow the `NSError **` out-parameter pattern: return `NO`/`nil` and fill the error.
- Tests with XCTest: `xcodebuild test -scheme App -destination 'platform=iOS Simulator,name=iPhone 16'`.

## Pitfalls
- Messaging `nil` returns 0/nil silently, hiding bugs; assert on required objects.
- Retain cycles between a controller and a block it owns leak the whole screen.
- Category methods with common names collide; prefix them (`rs_formattedPrice`).
- `NSMutableArray` is not thread-safe; confine it to one queue.

## Done when
- [ ] Builds with ARC and `-Wall` with no warnings.
- [ ] Public headers have nullability and generics annotations.
- [ ] Instruments Leaks shows no cycles on the main flows.
- [ ] XCTest suite passes.
