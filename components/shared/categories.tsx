'use client'

import { cn } from "@/lib/utils"
import React, { useState } from "react"
import { Button } from "../ui"


interface Props {
    className?: string
}

const items = ['Кондукторы', 'Водители', 'Киоскеры', 'Троллейбусы'];

export const Categories: React.FC<Props> = ({ className }) => {
    const [activeIndex, setActiveIndex] = useState(1);

    return (
        <div className={cn('inline-flex bg-gray-50 rounded p-1 gap-1', className)}>
            {items.map((item, index) => (
                <a
                    key={index}
                    className={cn(
                        'flex items-center rounded h-11 font-bold text-lg px-1.5',
                        activeIndex === index && 'bg-white shadow-md shadow-gray-200 text-primary'
                    )}
                    onClick={() => setActiveIndex(index)}
                >
                    <Button variant="ghost">
                        {item}
                    </Button>
                </a>
            ))}
        </div>
    );
};
