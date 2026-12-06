#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>

@interface OfflineProbe : NSObject <WebFrameLoadDelegate>
@property(nonatomic, strong) WebView *view;
@property(nonatomic, strong) NSWindow *window;
@property(nonatomic, copy) NSString *lastInput;
@end

@implementation OfflineProbe
- (void)poll {
  NSString *input = [self.view stringByEvaluatingJavaScriptFromString:
      @"document.getElementById('test-result')?.dataset.nativeInput ?? ''"];
  if (input.length && ![input isEqualToString:self.lastInput]) {
    self.lastInput = input;
    NSView *documentView = self.view.mainFrame.frameView.documentView;
    if ([input isEqualToString:@"enter"] || [input isEqualToString:@"space"]) {
      BOOL isEnter = [input isEqualToString:@"enter"];
      NSString *character = isEnter ? @"\r" : @" ";
      for (NSNumber *type in @[@(NSEventTypeKeyDown), @(NSEventTypeKeyUp)]) {
        NSEvent *event = [NSEvent keyEventWithType:type.unsignedIntegerValue location:NSZeroPoint modifierFlags:0
            timestamp:NSProcessInfo.processInfo.systemUptime windowNumber:self.window.windowNumber context:nil
            characters:character charactersIgnoringModifiers:character isARepeat:NO keyCode:(isEnter ? 36 : 49)];
        if (event.type == NSEventTypeKeyDown) [documentView keyDown:event];
        else [documentView keyUp:event];
      }
    } else {
      NSString *coordinates = [self.view stringByEvaluatingJavaScriptFromString:
          @"(() => { const r = document.querySelector('[data-message-id=visible] [data-dmr-control]').getBoundingClientRect(); return [r.x+r.width/2,r.y+r.height/2].join(','); })()"];
      NSArray<NSString *> *parts = [coordinates componentsSeparatedByString:@","];
      if (parts.count == 2) {
        NSPoint point = NSMakePoint(parts[0].doubleValue, NSHeight(self.view.bounds) - parts[1].doubleValue);
        for (NSNumber *type in @[@(NSEventTypeLeftMouseDown), @(NSEventTypeLeftMouseUp)]) {
          NSEvent *event = [NSEvent mouseEventWithType:type.unsignedIntegerValue location:point modifierFlags:0
              timestamp:NSProcessInfo.processInfo.systemUptime windowNumber:self.window.windowNumber context:nil
              eventNumber:0 clickCount:1 pressure:1];
          if (event.type == NSEventTypeLeftMouseDown) [documentView mouseDown:event];
          else [documentView mouseUp:event];
        }
      }
    }
  }
  NSString *status = [self.view stringByEvaluatingJavaScriptFromString:
      @"document.getElementById('test-result')?.dataset.status ?? ''"];
  if ([status isEqualToString:@"pass"] || [status isEqualToString:@"fail"]) {
    NSString *summary = [self.view stringByEvaluatingJavaScriptFromString:
        @"navigator.userAgent + '\\n' + document.getElementById('test-result').textContent"];
    puts(summary.UTF8String);
    exit([status isEqualToString:@"pass"] ? 0 : 1);
  }
  [self performSelector:@selector(poll) withObject:nil afterDelay:0.05];
}
- (void)webView:(WebView *)sender didFinishLoadForFrame:(WebFrame *)frame {
  if (frame == sender.mainFrame) [self poll];
}
@end

int main(int argc, char *argv[]) {
  @autoreleasepool {
    if (argc != 2) return 2;
    NSString *path = [NSString stringWithUTF8String:argv[1]];
    NSString *html = [NSString stringWithContentsOfFile:path encoding:NSUTF8StringEncoding error:nil];
    if (!html) return 2;

    [NSApplication sharedApplication];
    OfflineProbe *probe = [OfflineProbe new];
    probe.view = [[WebView alloc] initWithFrame:NSMakeRect(0, 0, 800, 600)];
    probe.window = [[NSWindow alloc] initWithContentRect:probe.view.frame styleMask:NSWindowStyleMaskBorderless
        backing:NSBackingStoreBuffered defer:NO];
    probe.window.contentView = probe.view;
    probe.view.frameLoadDelegate = probe;
    NSURL *base = [NSURL URLWithString:@"http://127.0.0.1:4173/__dmrestore_phase2b__/first"];
    [probe.view.mainFrame loadHTMLString:html baseURL:base];
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 8 * NSEC_PER_SEC), dispatch_get_main_queue(), ^{
      fputs("Offline DOM assertions timed out.\n", stderr);
      exit(1);
    });
    [NSApp run];
  }
}
