import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Settings } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useStyling } from '@/hooks/tasksHooks';
import { useEffect } from 'react';
import type { Font, Size } from '@/types';

export function Setting() {
  const { setNumberPerPage, updateSettings, numberPerPage, police, font } = useStyling();

  useEffect(() => {
    document.documentElement.style.setProperty('--app-font', `var(--font-${font})`);
  }, [font]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="cursor-pointer" aria-label="Open settings">
          <Settings />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="mr-2 w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="leading-none font-medium">Settings</h4>
            <p className="text-muted-foreground">Set your preferences.</p>
          </div>

          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="setting-font">Font</Label>
              <Select value={font} onValueChange={(v) => updateSettings({ font: v as Font })}>
                <SelectTrigger id="setting-font" className="max-w-40">
                  <SelectValue placeholder="Select a font" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Font</SelectLabel>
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
              <Label htmlFor="setting-size">Size</Label>
              <Select value={police} onValueChange={(v) => updateSettings({ size: v as Size })}>
                <SelectTrigger id="setting-size" className="max-w-40">
                  <SelectValue placeholder="Select a size" />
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
              <Label htmlFor="setting-per-page">Tasks per page</Label>
              <Select
                value={`${numberPerPage}`}
                onValueChange={(v) => setNumberPerPage(parseInt(v, 10))}
              >
                <SelectTrigger id="setting-per-page" className="max-w-40">
                  <SelectValue placeholder="Tasks per page" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Tasks per page</SelectLabel>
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
  );
}
