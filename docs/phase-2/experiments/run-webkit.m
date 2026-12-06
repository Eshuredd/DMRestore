#import <Cocoa/Cocoa.h>
#import <WebKit/WebKit.h>

// The system WebView runs a local synthetic page without a browser profile or extension.
@interface FixtureDelegate : NSObject <WebFrameLoadDelegate>
@property(nonatomic, strong) WebView *webView;
@end

@implementation FixtureDelegate

- (void)checkResult {
  NSString *status = [self.webView stringByEvaluatingJavaScriptFromString:
    @"document.querySelector('#result')?.dataset.status ?? ''"];
  if ([status isEqualToString:@"pass"] || [status isEqualToString:@"fail"]) {
    NSString *result = [self.webView stringByEvaluatingJavaScriptFromString:
      @"navigator.userAgent + '\\nroute mode: ' + document.querySelector('#result').dataset.routeMode + '\\n' + document.querySelector('#result').textContent"];
    puts(result.UTF8String);
    exit([status isEqualToString:@"pass"] ? 0 : 1);
  }
  [self performSelector:@selector(checkResult) withObject:nil afterDelay:0.05];
}

- (void)webView:(WebView *)view didFinishLoadForFrame:(WebFrame *)frame {
  if (frame == view.mainFrame) [self checkResult];
}

@end

int main(int argc, char **argv) {
  @autoreleasepool {
    if (argc != 2) {
      fputs("Usage: run-webkit PATH_TO_SYNTHETIC_FIXTURE\n", stderr);
      return 2;
    }
    NSError *error;
    NSString *path = [NSString stringWithUTF8String:argv[1]];
    NSString *html = [NSString stringWithContentsOfFile:path encoding:NSUTF8StringEncoding error:&error];
    if (!html) {
      fprintf(stderr, "Cannot read the local fixture: %s\n", error.localizedDescription.UTF8String);
      return 2;
    }

    [NSApplication sharedApplication];
    FixtureDelegate *fixture = [FixtureDelegate new];
    fixture.webView = [[WebView alloc] initWithFrame:NSZeroRect];
    fixture.webView.frameLoadDelegate = fixture;
    // The reserved base supplies a synthetic pathname for the in-memory HTML.
    [fixture.webView.mainFrame loadHTMLString:html baseURL:[NSURL URLWithString:@"https://fixture.invalid/"]];
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 8 * NSEC_PER_SEC), dispatch_get_main_queue(), ^{
      fputs("The WebView did not finish the fixture before the timeout.\n", stderr);
      exit(1);
    });
    [NSApp run];
  }
}
