import { cn } from "@/lib/utils"
import React from "react"
import { Container } from "./container"
import Image from "next/image"
import { Button } from "../ui"
import { User } from "lucide-react"

interface Props {
    className?: string
}

export const Header: React.FC<Props> = ({ className }) => {
    return (
        <header className={cn('', className)}>
            <Container className="bg-white flex items-center justify-between rounded-b py-7">
                {/* Лево */}
                <div className="flex items-center gap-2 ml-5">
                    <Image className="rounded-full" src='/logo2.png' alt='Logo' width={35} height={35} />
                    <div>
                        <h1 className="text-2xl font-bold">МУТП</h1>
                        <p className="text-sm text-gray-400 leading-3">Рубцовск</p>
                    </div>
                </div>
                {/* Право */}
                <div className="flex item-center gap-3 mr-7">
                    <Button variant="outline" className="flex items-center gap-1">
                        <User size={16} />
                        Войти
                    </Button>
                </div>
            </Container>
        </header>
    )
}
