import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export default function DataTable(){

  const tableData = [
    {status: "In Progress", title: "Project Alpha", deadline: "19/01/2006", actions:"Edit"},
    {status: "Completed", title: "Project Beta", deadline: "19/01/2006", actions:"View"},
    {status: "In Progress", title: "Project Gamma", deadline: "19/01/2006", actions:"Edit"},
    {status: "On Hold", title: "Project Delta", deadline: "19/01/2006", actions:"View"},
    {status: "Completed", title: "Project Epsilon", deadline: "19/01/2006", actions:"View"},
  ];

  return (

    <Table className="border-1  w-18/20 rounded-full border-gray-500 ">
  <TableHeader className="  ">
    <TableRow className="bg-gray-800 py-10 px-5">
      <TableHead className="">Status</TableHead>
      <TableHead className="w-[100px]">Title</TableHead>
      <TableHead>Deadline</TableHead>
      <TableHead>Actions</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {tableData.map((data, index) => 
      <TableRow key={index}>
      <TableCell className="my-4 mx-3 rounded-md flex justify-center bg-gray-700">{data.status}</TableCell>
      <TableCell >{data.title}</TableCell>
      <TableCell>{data.deadline}</TableCell>
      <TableCell >{data.actions}</TableCell>
    </TableRow>
    )}
    
  </TableBody>
</Table>
    );
}