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

const applyFormSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  email: z.string().email("올바른 이메일을 입력해주세요"),
  school: z.string().min(1, "학교명을 입력해주세요"),
  major: z.string().min(1, "학과를 입력해주세요"),
  studentId: z.string().min(1, "학번을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
  contestName: z.string().min(1, "공모전 이름을 입력해주세요"),
  introduction: z.string().min(1, "자기소개를 입력해주세요"),
});

type ApplyFormValues = z.infer<typeof applyFormSchema>;

export default function TeamApplyForm() {
  const { toast } = useToast();
  const [fields, setFields] = useState<string[]>(["기획"]);
  const [newField, setNewField] = useState("");

  const form = useForm<ApplyFormValues>({
    resolver: zodResolver(applyFormSchema),
    defaultValues: {
      name: "",
      email: "",
      school: "",
      major: "",
      studentId: "",
      phone: "",
      contestName: "",
      introduction: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ApplyFormValues & { fields: string[] }) => {
      const res = await apiRequest("POST", "/api/team-applications", data);
      return await res.json();
    },
    onSuccess: () => {
      toast({
        title: "지원서 제출 완료!",
        description: "팀 모집자가 확인 후 연락드립니다.",
      });
      form.reset();
      setFields(["기획"]);
    },
    onError: () => {
      toast({
        title: "제출 실패",
        description: "다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const addField = () => {
    if (newField.trim() && !fields.includes(newField.trim())) {
      setFields([...fields, newField.trim()]);
      setNewField("");
    }
  };

  const removeField = (index: number) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const onSubmit = (data: ApplyFormValues) => {
    if (fields.length === 0) {
      toast({
        title: "원하는 분야를 추가해주세요",
        variant: "destructive",
      });
      return;
    }
    mutation.mutate({ ...data, fields });
  };

  return (
    <section id="apply-form" className="py-16 md:py-24 bg-card">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            함께할 팀을 찾고 있나요?
          </h2>
          <p className="text-muted-foreground">
            원하는 프로젝트에 지원하고 팀원으로 함께하세요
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
                        <Input placeholder="홍길동" {...field} data-testid="input-apply-name" />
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
                        <Input type="email" placeholder="example@email.com" {...field} data-testid="input-apply-email" />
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
                        <Input placeholder="서울대학교" {...field} data-testid="input-apply-school" />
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
                        <Input placeholder="컴퓨터공학과" {...field} data-testid="input-apply-major" />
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
                        <Input placeholder="20210001" {...field} data-testid="input-apply-studentid" />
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
                        <Input placeholder="010-1234-5678" {...field} data-testid="input-apply-phone" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div>
                <FormLabel>원하는 분야 <span className="text-primary">*</span></FormLabel>
                <div className="flex gap-2 mb-3 mt-2 flex-wrap">
                  {fields.map((field, index) => (
                    <div
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary/10 text-primary text-sm font-medium"
                      data-testid={`badge-apply-field-${index}`}
                    >
                      {field}
                      <button
                        type="button"
                        onClick={() => removeField(index)}
                        className="hover-elevate rounded-full"
                        data-testid={`button-remove-field-${index}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="분야 입력 (예: 디자인, 개발, 마케팅)"
                    value={newField}
                    onChange={(e) => setNewField(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addField())}
                    data-testid="input-apply-new-field"
                  />
                  <Button type="button" variant="outline" onClick={addField} data-testid="button-add-field">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <FormField
                control={form.control}
                name="contestName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>공모전 이름 <span className="text-primary">*</span></FormLabel>
                    <FormControl>
                      <Input placeholder="2024 창업 아이디어 공모전" {...field} data-testid="input-apply-contest" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="introduction"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>간단한 자기소개와 능력 <span className="text-primary">*</span></FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="자신의 강점과 경험을 소개해주세요"
                        className="min-h-32 resize-none"
                        {...field}
                        data-testid="textarea-apply-introduction"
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
                data-testid="button-submit-apply"
              >
                {mutation.isPending ? "제출 중..." : "지원서 제출하기"}
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    </section>
  );
}
