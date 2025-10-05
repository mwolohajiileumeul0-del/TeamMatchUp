import { Users, Shield, Award } from "lucide-react";
import { Card } from "@/components/ui/card";

const benefits = [
  {
    icon: Users,
    title: "공모전 팀원 구하기 힘드시죠?",
    description: "MateUp에서 프로젝트에 딱 맞는 팀원을 빠르게 찾아보세요. 기획, 디자인, 개발, 마케팅 등 다양한 분야의 대학생들이 기다리고 있어요."
  },
  {
    icon: Shield,
    title: "검증된 팀원과 함께하세요",
    description: "프로젝트 후 익명 평가 시스템으로 신뢰도 높은 팀원을 확인할 수 있어요. 더 이상 무책임한 팀원 때문에 고생하지 마세요."
  },
  {
    icon: Award,
    title: "프로젝트 후 평가로 신뢰도 UP",
    description: "협업이 끝난 후 서로를 익명으로 평가하며 포트폴리오를 쌓아가세요. 좋은 평가는 다음 프로젝트의 기회가 됩니다."
  }
];

export default function Benefits() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            왜 MateUp을 사용해야 할까요?
          </h2>
          <p className="text-muted-foreground text-lg">
            대학생 여러분의 성공적인 프로젝트를 위한 최고의 선택
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index} 
                className="p-6 hover-elevate transition-all duration-300"
                data-testid={`card-benefit-${index}`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
