import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  studentData,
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
import { ArrowLeft, BookOpen, Clock, TrendingUp } from "lucide-react";

const SubjectDetail = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();

  const subject = studentData.subjects.find((s) => s.id === subjectId);

  if (!subject) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Subject not found.</p>
      </div>
    );
  }

  const completion = getSubjectCompletion(subject);
  const hours = getSubjectHours(subject);
  const completedCount = subject.chapters.filter((ch) => ch.completionPercent === 100).length;

  const chapterChartData = subject.chapters.map((ch) => ({
    name: ch.name.length > 18 ? ch.name.slice(0, 16) + "…" : ch.name,
    completion: ch.completionPercent,
    hours: ch.hoursSpent,
  }));

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card px-6 py-5">
        <div className="mx-auto max-w-6xl">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  className="cursor-pointer"
                  onClick={() => navigate("/")}
                >
                  Report
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{subject.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                {subject.name}
              </h1>
              <p className="text-sm text-muted-foreground">
                Chapter-wise progress for {studentData.name}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8 space-y-8">
        {/* Subject Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <SummaryCard
            icon={<TrendingUp className="h-5 w-5" />}
            label="Completion"
            value={`${completion}%`}
            color={subject.color}
          />
          <SummaryCard
            icon={<Clock className="h-5 w-5" />}
            label="Total Hours"
            value={`${hours} hrs`}
            color={subject.color}
          />
          <SummaryCard
            icon={<BookOpen className="h-5 w-5" />}
            label="Ebooks Done"
            value={`${completedCount} / ${subject.chapters.length}`}
            color={subject.color}
          />
        </div>

        {/* Chapter Progress Chart */}
        <Card className="shadow-md border-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Chapter-wise Completion</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chapterChartData}
                margin={{ top: 10, right: 10, bottom: 0, left: -10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  interval={0}
                  angle={-20}
                  textAnchor="end"
                  height={60}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  unit="%"
                />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                    fontSize: 13,
                  }}
                  formatter={(value: number) => [`${value}%`, "Completion"]}
                />
                <Bar dataKey="completion" radius={[6, 6, 0, 0]} maxBarSize={40}>
                  {chapterChartData.map((_, idx) => (
                    <Cell key={idx} fill={subject.color} opacity={0.7 + (idx % 3) * 0.1} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Chapter Table */}
        <Card className="shadow-md border-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Chapter Details</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                 <TableRow>
                   <TableHead className="w-8">#</TableHead>
                   <TableHead>Chapter</TableHead>
                   <TableHead className="w-48">Progress</TableHead>
                   <TableHead className="text-right w-28">Learning Resource Usage</TableHead>
                   <TableHead className="text-right w-28">Assessment Usage</TableHead>
                   <TableHead className="text-right w-24">Hours</TableHead>
                 </TableRow>
              </TableHeader>
              <TableBody>
                {subject.chapters.map((ch, idx) => (
                  <TableRow key={ch.id}>
                   <TableCell className="text-muted-foreground">{idx + 1}</TableCell>
                     <TableCell className="font-medium">{ch.name}</TableCell>
                     <TableCell>
                       <div className="flex items-center gap-2">
                         <Progress
                           value={ch.completionPercent}
                           className="h-2 flex-1"
                           style={
                             {
                               "--progress-color": subject.color,
                             } as React.CSSProperties
                           }
                         />
                         <span className="w-10 text-right text-xs font-medium text-foreground">
                           {ch.completionPercent}%
                         </span>
                       </div>
                     </TableCell>
                     <TableCell className="text-right text-muted-foreground">
                       {ch.learningResourceUsage ?? "—"}
                     </TableCell>
                     <TableCell className="text-right text-muted-foreground">
                       {ch.assessmentUsage ?? "—"}
                     </TableCell>
                     <TableCell className="text-right text-muted-foreground">
                       {ch.hoursSpent} hrs
                     </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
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

export default SubjectDetail;
