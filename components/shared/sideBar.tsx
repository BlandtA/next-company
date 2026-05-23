'use client'

import React, { useState } from "react"
import { Button } from "../ui"
import { User } from "lucide-react"
import { cn } from "@/lib/utils";

interface Props {
    className?: string
}

const items = ['Справочники', 'Группа 2', 'Группа 3', 'Группа 4', 'Группа 5'];

export const SideBar: React.FC<Props> = ({ className }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className={cn("h-[760px] w-[250px] bg-white rounded p-5 pr-10 pt-0", className)}>
            {items.map((item, index) => (
                <a
                    key={index}
                    className={cn(
                        'flex items-center rounded mt-[19px] text-primary hover:bg-myHover2',
                        activeIndex === index && 'bg-primary text-white hover:bg-primary'
                    )}
                    onClick={() => setActiveIndex(index)}
                >
                    <Button variant="ghost2" className="w-[180px] h-[50px] text-lg gap-1">
                        <User size={16} />
                        {item}
                    </Button>
                </a>
            ))}
        </div>
    )
}
