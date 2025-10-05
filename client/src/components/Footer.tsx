export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-3">MateUp</h3>
            <p className="text-sm text-muted-foreground">
              대학생을 위한 팀 매칭 서비스
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">문의</h4>
            <p className="text-sm text-muted-foreground">
              이메일: contact@mateup.com
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-3">소셜</h4>
            <div className="flex gap-4">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Instagram
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Facebook
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 MateUp. 대학생을 위한 팀 매칭 서비스
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              개인정보처리방침
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              이용약관
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
