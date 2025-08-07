import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface StatCardProps {
  title: string;
  amount: string | number;
  perc: string;
  percColor: string;
}

export default function StatCard({ title, amount, perc, percColor }: StatCardProps) {
  return (
    <Card className="bg-transparent border-2 w-[22%] mr-3 ml-0">
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold">{amount}</p>
      </CardContent>
      <CardFooter>
        <p className="text-xl" style={{color:percColor}}>{perc}</p>
      </CardFooter>
    </Card>
  );
}
