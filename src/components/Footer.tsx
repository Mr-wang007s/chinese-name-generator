export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            © 2024 智能起名. 基于 AI 技术，为您的宝宝取一个好名字
          </div>
          <div className="text-xs text-muted-foreground/70">
            本应用仅供参考，名字选择请结合个人喜好和家庭传统
          </div>
        </div>
      </div>
    </footer>
  );
}
