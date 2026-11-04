export default function FootBar(): React.ReactElement {
    return (
        <div className="bg-muted border-t-2 shadow-accent 
        dark:shadow-accent-foreground
        py-4 px-6  flex justify-center w-full">


        <div className="font-light flex flex-wrap justify-center 
        tracking-wide text-sm text-muted-foreground gap-2 items-center">
            <p> &copy; 2026 </p>
            <p>MiniTodoApp</p>
            <p>all right reserved</p>
        </div>

        </div>)
}