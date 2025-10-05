import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LogOut, Users, UserPlus } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { TeamRecruitment, TeamApplication } from "@shared/schema";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("recruitments");

  const { data: recruitments = [], isLoading: recruitmentsLoading } = useQuery<TeamRecruitment[]>({
    queryKey: ["/api/team-recruitments"],
  });

  const { data: applications = [], isLoading: applicationsLoading } = useQuery<TeamApplication[]>({
    queryKey: ["/api/team-applications"],
  });

  const handleLogout = () => {
    setLocation("/admin");
  };

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">
              <span className="text-primary">MateUp</span> 관리자
            </h1>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 text-green-600 text-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              실시간 업데이트
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout} data-testid="button-logout">
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">팀원 모집 신청</p>
                <p className="text-3xl font-bold text-foreground">
                  {recruitmentsLoading ? "..." : recruitments.length}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">팀 지원 신청</p>
                <p className="text-3xl font-bold text-foreground">
                  {applicationsLoading ? "..." : applications.length}
                </p>
              </div>
            </div>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="recruitments" data-testid="tab-recruitments">
              팀원 모집 신청
            </TabsTrigger>
            <TabsTrigger value="applications" data-testid="tab-applications">
              팀 지원 신청
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recruitments" className="space-y-4">
            {recruitmentsLoading ? (
              <Card className="p-8 text-center text-muted-foreground">
                로딩 중...
              </Card>
            ) : recruitments.length === 0 ? (
              <Card className="p-8 text-center text-muted-foreground">
                아직 팀원 모집 신청이 없습니다.
              </Card>
            ) : (
              recruitments.map((item) => (
                <Card key={item.id} className="p-6" data-testid={`card-recruitment-${item.id}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-1">
                        {item.projectName}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(item.createdAt)}
                      </p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {item.positions.map((position, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-md bg-primary/10 text-primary text-sm font-medium"
                        >
                          {position}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">이름</p>
                      <p className="text-foreground font-medium">{item.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">이메일</p>
                      <p className="text-foreground font-medium">{item.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">학교</p>
                      <p className="text-foreground font-medium">{item.school}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">학과</p>
                      <p className="text-foreground font-medium">{item.major}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">학번</p>
                      <p className="text-foreground font-medium">{item.studentId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">전화번호</p>
                      <p className="text-foreground font-medium">{item.phone}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-2">소개 및 목표</p>
                    <p className="text-foreground">{item.description}</p>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="applications" className="space-y-4">
            {applicationsLoading ? (
              <Card className="p-8 text-center text-muted-foreground">
                로딩 중...
              </Card>
            ) : applications.length === 0 ? (
              <Card className="p-8 text-center text-muted-foreground">
                아직 팀 지원 신청이 없습니다.
              </Card>
            ) : (
              applications.map((item) => (
                <Card key={item.id} className="p-6" data-testid={`card-application-${item.id}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-1">
                        {item.contestName}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(item.createdAt)}
                      </p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {item.fields.map((field, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-md bg-primary/10 text-primary text-sm font-medium"
                        >
                          {field}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground">이름</p>
                      <p className="text-foreground font-medium">{item.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">이메일</p>
                      <p className="text-foreground font-medium">{item.email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">학교</p>
                      <p className="text-foreground font-medium">{item.school}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">학과</p>
                      <p className="text-foreground font-medium">{item.major}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">학번</p>
                      <p className="text-foreground font-medium">{item.studentId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">전화번호</p>
                      <p className="text-foreground font-medium">{item.phone}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-muted-foreground mb-2">자기소개 및 능력</p>
                    <p className="text-foreground">{item.introduction}</p>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
