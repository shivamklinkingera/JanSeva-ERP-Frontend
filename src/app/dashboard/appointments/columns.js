
"use client"

import { MoreHorizontal, ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export const columns = [
  {
    accessorKey: "appointment_date",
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
        return new Date(row.getValue("appointment_date")).toLocaleString()
    }
  },
  {
    accessorKey: "patients.full_name", // Accessing nested data? Tanstack handles dot notation accessorKey for filtering, but cell rendering needs care
    id: "patient_name", // explicit id for column
    header: "Patient",
    cell: ({ row }) => row.original.patients?.full_name || 'N/A'
  },
  {
    accessorKey: "doctors.users.full_name",
    id: "doctor_name",
    header: "Doctor",
    cell: ({ row }) => row.original.doctors?.users?.full_name || 'N/A'
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
        const status = row.getValue("status")
        return <Badge variant={status === 'completed' ? 'default' : 'secondary'}>{status}</Badge>
    }
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const appointment = row.original
 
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
            <DropdownMenuItem>View Details</DropdownMenuItem>
            <DropdownMenuItem>Update Status</DropdownMenuItem>
            <DropdownMenuItem>Prescribe</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
