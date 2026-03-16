import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  studentData,
  getOverallCompletion,
  getTotalHours,
  getCompletedEbooks,
  getSubjectCompletion,
  getSubjectHours,
} from "@/data/studentData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { BookOpen, Clock, GraduationCap, TrendingUp, ChevronRight } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const overall = getOverallCompletion(studentData);
  const totalHours = getTotalHours(studentData);
  const ebooks = getCompletedEbooks(studentData);

  const subjectChartData = studentData.subjects.map((s) => ({
    name: s.name,
    completion: getSubjectCompletion(s),
    hours: getSubjectHours(s),
    color: s.color,
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card px-6 py-5">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Ebook Usage and Completion Report
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Academic Progress Dashboard
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8 space-y-8">
        {/* Student Info */}
        <Card className="border-none shadow-md bg-card">
          <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold">
                {studentData.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">{studentData.name}</h2>
                <p className="text-sm text-muted-foreground">
                  Class {studentData.class} · Roll No. {studentData.rollNumber}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Overall</span>
              <div className="w-32">
                <Progress value={overall} className="h-2.5" />
              </div>
              <span className="text-sm font-semibold text-foreground">{overall}%</span>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SummaryCard
            icon={<TrendingUp className="h-5 w-5" />}
            label="Overall Completion"
            value={`${overall}%`}
            color="hsl(var(--primary))"
          />
          <SummaryCard
            icon={<Clock className="h-5 w-5" />}
            label="Total Hours"
            value={`${totalHours} hrs`}
            color="hsl(var(--subject-evs))"
          />
          <SummaryCard
            icon={<BookOpen className="h-5 w-5" />}
            label="Ebooks Completed"
            value={`${ebooks.completed} / ${ebooks.total}`}
            color="hsl(var(--subject-math))"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="shadow-md border-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Subject-wise Completion</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectChartData} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} unit="%" />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                      fontSize: 13,
                    }}
                    formatter={(value: number) => [`${value}%`, "Completion"]}
                  />
                  <Bar dataKey="completion" radius={[6, 6, 0, 0]} maxBarSize={48}>
                    {subjectChartData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="shadow-md border-none">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Hours Spent per Subject</CardTitle>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectChartData} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} unit="h" />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                      fontSize: 13,
                    }}
                    formatter={(value: number) => [`${value} hrs`, "Time Spent"]}
                  />
                  <Bar dataKey="hours" radius={[6, 6, 0, 0]} maxBarSize={48}>
                    {subjectChartData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Subject Cards */}
        <section>
          <h3 className="mb-4 text-lg font-semibold text-foreground">Subjects</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {studentData.subjects.map((subject) => {
              const completion = getSubjectCompletion(subject);
              const hours = getSubjectHours(subject);
              return (
                <Card
                  key={subject.id}
                  className="cursor-pointer shadow-sm border-none transition-shadow hover:shadow-md"
                  onClick={() => navigate(`/subject/${subject.id}`)}
                >
                  <CardContent className="flex items-center justify-between p-5">
                    <div className="flex items-center gap-4">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg"
                        style={{ backgroundColor: subject.color + "22", color: subject.color }}
                      >
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{subject.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {subject.chapters.length} chapters · {hours} hrs
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-sm font-semibold text-foreground">{completion}%</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

function SummaryCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <Card className="border-none shadow-md">
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ backgroundColor: color + "18", color }}
        >
          {icon}
        </div>
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-xl font-bold text-foreground">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default Index;
