import { cn } from "@/lib/utils"
import React from "react"
import { Categories } from "./categories"
import { Button } from "../ui"
import { Plus } from "lucide-react"

interface Props {
    className?: string
}

export const TopBar: React.FC<Props> = ({ className }) => {
    return (
        <div className={cn('flex items-center justify-between rounded py-5 px-2 mb-2 shadow-lg shadow-black/5 z-10', className)}>
            <Categories />
            <div>
                <Button variant="default" className="gap-1 text-lg h-[52px]">
                    <Plus size={16} />
                    Добавить запись
                </Button>
            </div>
        </div>
    )
}
