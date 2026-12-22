"use client"
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
const ThemeToggle = () => {
  const { setTheme } = useTheme();
  const toggleTheme = ()=>{
    setTheme((theme)=> theme === "light" ? "dark" : "light"    )
  }
  return (
    <div>
      <Button onClick={toggleTheme} variant="outline" size="icon" className="w-10 h-10 hover:scale-110 hover:cursor-pointer duration-300 ease-in-out border-primary dark:border-primary border-2">
        <Sun className="h-2 w-2 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      </Button>
    </div>
  );
};

export default ThemeToggle;
