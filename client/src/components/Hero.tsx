import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToForm = (formId: string) => {
    const element = document.getElementById(formId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-background py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          3,000+ 대학생이 함께하고 있어요
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
          공모전 팀원, <br className="md:hidden" />
          <span className="text-primary">MateUp</span>에서 찾으세요
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          검증된 팀원과 함께 프로젝트를 성공시키고,
          <br className="hidden md:block" />
          협업 후에는 서로를 평가하며 성장하세요
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="text-base font-semibold"
            onClick={() => scrollToForm('recruit-form')}
            data-testid="button-recruit-team"
          >
            팀원 모집하기
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-base font-semibold"
            onClick={() => scrollToForm('apply-form')}
            data-testid="button-find-team"
          >
            팀 찾기
          </Button>
        </div>
      </div>
    </section>
  );
}
