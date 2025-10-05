import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

const recruitFormSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  email: z.string().email("올바른 이메일을 입력해주세요"),
  school: z.string().min(1, "학교명을 입력해주세요"),
  major: z.string().min(1, "학과를 입력해주세요"),
  studentId: z.string().min(1, "학번을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
  projectName: z.string().min(1, "프로젝트/공모전 이름을 입력해주세요"),
  description: z.string().min(1, "소개 및 목표를 입력해주세요"),
});

type RecruitFormValues = z.infer<typeof recruitFormSchema>;

export default function TeamRecruitForm() {
  const { toast } = useToast();
  const [positions, setPositions] = useState<string[]>(["기획"]);
  const [newPosition, setNewPosition] = useState("");

  const form = useForm<RecruitFormValues>({
    resolver: zodResolver(recruitFormSchema),
    defaultValues: {
      name: "",
      email: "",
      school: "",
      major: "",
      studentId: "",
      phone: "",
      projectName: "",
      description: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: RecruitFormValues & { positions: string[] }) => {
      const res = await apiRequest("POST", "/api/team-recruitments", data);
      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "팀원 모집 신청 완료!",
        description: "관리자 검토 후 곧 공개됩니다.",
      });
      form.reset();
      setPositions(["기획"]);
    },
    onError: () => {
      toast({
        title: "신청 실패",
        description: "다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const addPosition = () => {
    if (newPosition.trim() && !positions.includes(newPosition.trim())) {
      setPositions([...positions, newPosition.trim()]);
      setNewPosition("");
    }
  };

  const removePosition = (index: number) => {
    setPositions(positions.filter((_, i) => i !== index));
  };

  const onSubmit = (data: RecruitFormValues) => {
    if (positions.length === 0) {
      toast({
        title: "모집 분야를 추가해주세요",
        variant: "destructive",
      });
      return;
    }
    mutation.mutate({ ...data, positions });
  };

  return (
    <section id="recruit-form" className="py-16 md:py-24 bg-background">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            팀원을 모집하고 있나요?
          </h2>
          <p className="text-muted-foreground">
            필요한 팀원을 등록하고 함께할 동료를 찾아보세요
          </p>
        </div>

        <Card className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>이름 <span className="text-primary">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="홍길동" {...field} data-testid="input-recruit-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>이메일 <span className="text-primary">*</span></FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="example@email.com" {...field} data-testid="input-recruit-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="school"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>학교명 <span className="text-primary">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="서울대학교" {...field} data-testid="input-recruit-school" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="major"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>학과 <span className="text-primary">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="컴퓨터공학과" {...field} data-testid="input-recruit-major" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="studentId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>학번 <span className="text-primary">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="20210001" {...field} data-testid="input-recruit-studentid" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>전화번호 <span className="text-primary">*</span></FormLabel>
                      <FormControl>
                        <Input placeholder="010-1234-5678" {...field} data-testid="input-recruit-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="projectName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>프로젝트/공모전 이름 <span className="text-primary">*</span></FormLabel>
                    <FormControl>
                      <Input placeholder="2024 창업 아이디어 공모전" {...field} data-testid="input-recruit-project" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div>
                <FormLabel>모집 분야 <span className="text-primary">*</span></FormLabel>
                <div className="flex gap-2 mb-3 mt-2 flex-wrap">
                  {positions.map((position, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary/10 text-primary text-sm font-medium"
                      data-testid={`badge-recruit-position-${index}`}
                    >
                      {position}
                      <button
                        type="button"
                        onClick={() => removePosition(index)}
                        className="hover-elevate rounded-full"
                        data-testid={`button-remove-position-${index}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="분야 입력 (예: 디자인, 개발, 마케팅)"
                    value={newPosition}
                    onChange={(e) => setNewPosition(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addPosition())}
                    data-testid="input-recruit-new-position"
                  />
                  <Button type="button" variant="outline" onClick={addPosition} data-testid="button-add-position">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>간단한 소개 및 목표 <span className="text-primary">*</span></FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="프로젝트에 대한 간단한 소개와 목표를 작성해주세요"
                        className="min-h-32 resize-none"
                        {...field}
                        data-testid="textarea-recruit-description"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full font-semibold" 
                size="lg" 
                disabled={mutation.isPending}
                data-testid="button-submit-recruit"
              >
                {mutation.isPending ? "제출 중..." : "팀원 모집 등록하기"}
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    </section>
  );
}
