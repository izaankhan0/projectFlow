import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Bell } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function NavBar() {
  const notifications = [
    { id:"1",heading: "heading", content: "this is content" },
    { id:"2",heading: "heading", content: "this is content" },
    { id:"3",heading: "heading", content: "this is contenhis is contenhis is content" },
  ];
  return (
    <div className="flex justify-between px-10 py-5 border-b-[0.5px] border-gray-700">
      <div className="flex items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          className="mr-2 lucide lucide-workflow-icon lucide-workflow"
        >
          <rect width="8" height="8" x="3" y="3" rx="2" />
          <path d="M7 11v4a2 2 0 0 0 2 2h4" />
          <rect width="8" height="8" x="13" y="13" rx="2" />
        </svg>
        <h1 className="text-3xl font-bold pb-1 ml-1">ProjectFlow</h1>
      </div>
      <div className="flex justify-center items-center">
        <div className="relative">
          <Search className="absolute left-3 top-[48%] -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input type="text" placeholder="Search " className="pl-10 w-64" />
        </div>

        <div className="bg-gray-800 rounded-sm flex justify-center items-center px-3 mx-7 h-full">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Bell />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.map((notification) => (
                <DropdownMenuItem
                  key={notification.id}
                  className="flex flex-col items-start"
                >
                  <h2 className="text-lg font-semibold">{notification.heading}</h2>
                  <p className="text-sm">
                    Status: {notification.content}
                  </p>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Avatar>
          <AvatarImage src="https://avatars.githubusercontent.com/u/137004982?s=400&u=b42c23fe23b9d21faf6bccc197e24d39aaa83aab&v=4" />
          <AvatarFallback>IK</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
