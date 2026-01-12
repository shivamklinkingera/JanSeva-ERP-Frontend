
"use client"

import { MoreHorizontal, ArrowUpDown, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from 'next/link'

export const columns = [
  {
    accessorKey: "created_at",
    header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Date
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        )
      },
    cell: ({ row }) => {
        return new Date(row.getValue("created_at")).toLocaleDateString()
    }
  },
  {
    accessorKey: "test_name",
    header: "Test Name",
  },
  {
    accessorKey: "doctors.users.full_name",
    header: "Prescribed By",
    cell: ({ row }) => row.original.doctors?.users?.full_name || 'N/A'
  },
  {
    accessorKey: "report_url",
    header: "Report",
    cell: ({ row }) => {
        const url = row.getValue("report_url");
        if (!url) return <span className="text-muted-foreground">Pending</span>
        return (
            <Link href={url} target="_blank" className="flex items-center text-blue-600 hover:underline">
                <FileText className="w-4 h-4 mr-1"/> View
            </Link>
        )
    }
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const report = row.original
 
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem>Download</DropdownMenuItem>
            <DropdownMenuItem>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
