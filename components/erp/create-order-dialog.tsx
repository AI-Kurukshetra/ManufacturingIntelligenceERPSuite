"use client";

import { useState } from "react";
import { FilePlus2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function CreateOrderDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<Button variant="outline" className="border-slate-200 bg-white text-slate-700 hover:bg-slate-100" />}
      >
        <FilePlus2 className="mr-2 h-4 w-4" />
        Create Order
      </DialogTrigger>
      <DialogContent className="border-slate-200 bg-white text-slate-900">
        <DialogHeader>
          <DialogTitle>Create Order</DialogTitle>
          <DialogDescription className="text-slate-500">
            Launch a new sales or purchase order workflow.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <Select>
            <SelectTrigger className="border-slate-200 bg-white">
              <SelectValue placeholder="Order type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sales">Sales order</SelectItem>
              <SelectItem value="purchase">Purchase order</SelectItem>
            </SelectContent>
          </Select>
          <div className="grid gap-4 md:grid-cols-2">
            <Input placeholder="Customer or supplier" className="border-slate-200 bg-white" />
            <Input placeholder="Expected amount" type="number" className="border-slate-200 bg-white" />
          </div>
        </div>
        <DialogFooter>
          <Button
            className="bg-blue-600 text-white hover:bg-blue-700"
            onClick={() => {
              toast.success("Order workspace opened", {
                description: "A new order draft has been added to the operations queue.",
              });
              setOpen(false);
            }}
          >
            Create Draft
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
