import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Settings } from 'lucide-react';

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { useStyling } from '@/hooks/tasksHooks.ts';
import { useEffect, useMemo } from "react";
import type { Font, Size } from "@/types";


export function Setting() {

    const { setNumberPerPage, updateSettings, numberPerPage, police, font } = useStyling()

    useEffect(() => {
        const root = document.documentElement
        root.style.setProperty('font-family', `var(--font-${font})`)
    }, [font])

    const handleNumberPerPage = useMemo(() => {
        return (value: string) => {
            const nb = parseInt(value, 10)
            setNumberPerPage(nb)
        }
    }, [numberPerPage])

    const handleSize = useMemo(() => {
        return (value: Size) => {
            updateSettings({ size: value })
        }
    }, [police])

    const handleFont = useMemo(() => {
        return (value: Font) => {
            updateSettings({ font: value })
        }
    }, [police])

    return (<Popover>
        <PopoverTrigger asChild>
            <Button variant="outline" className='cursor-pointer'><Settings /></Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 mr-2">
            <div className="grid gap-4">
                <div className="space-y-2">
                    <h4 className="leading-none font-medium">Settings</h4>
                    <p className="text-muted-foreground">
                        Here, you can set your preferences.
                    </p>
                </div>

                <div className="grid gap-2">
                    <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="maxWidth">Police</Label>
                        <Select value={font} onValueChange={(val) => handleFont(val as Font)} >
                            <SelectTrigger className="max-w-40">
                                <SelectValue placeholder="Select a police" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Police</SelectLabel>
                                    <SelectItem value="sans">System Sans</SelectItem>
                                    <SelectItem value="inter">Inter</SelectItem>
                                    <SelectItem value="roboto">Roboto</SelectItem>
                                    <SelectItem value="poppins">Poppins</SelectItem>
                                    <SelectItem value="nunito">Nunito</SelectItem>
                                    <SelectItem value="plus-jakarta">Plus Jakarta Sans</SelectItem>
                                    <SelectItem value="outfit">Outfit</SelectItem>
                                    <SelectItem value="space-grotesk">Space Grotesk</SelectItem>
                                    <SelectItem value="dm-sans">DM Sans</SelectItem>
                                    <SelectItem value="lexend">Lexend</SelectItem>
                                    <SelectItem value="serif">System Serif</SelectItem>
                                    <SelectItem value="merriweather">Merriweather</SelectItem>
                                    <SelectItem value="playfair">Playfair Display</SelectItem>
                                    <SelectItem value="lora">Lora</SelectItem>
                                    <SelectItem value="cormorant">Cormorant Garamond</SelectItem>
                                    <SelectItem value="mono">System Mono</SelectItem>
                                    <SelectItem value="jetbrains">JetBrains Mono</SelectItem>
                                    <SelectItem value="fira-code">Fira Code</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="maxHeight">Size</Label>
                        <Select value={police} onValueChange={(value) => handleSize(value as Size)} >
                            <SelectTrigger className="max-w-40">
                                <SelectValue placeholder="Set up a size" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Size</SelectLabel>
                                    <SelectItem value="xs">xs</SelectItem>
                                    <SelectItem value="sm">sm</SelectItem>
                                    <SelectItem value="md">md</SelectItem>
                                    <SelectItem value="lg">lg</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="grid grid-cols-3 items-center gap-4">
                        <Label htmlFor="taskPerPage">taskPerPage</Label>
                        <Select value={`${numberPerPage}`}
                            onValueChange={(value) => handleNumberPerPage(value)} >
                            <SelectTrigger className="max-w-40">
                                <SelectValue placeholder="Task per page" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>task Per Page</SelectLabel>
                                    <SelectItem value="3">3</SelectItem>
                                    <SelectItem value="5">5</SelectItem>
                                    <SelectItem value="7">7</SelectItem>
                                    <SelectItem value="10">10</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>

                </div>
            </div>
        </PopoverContent>
    </Popover>
    )
}