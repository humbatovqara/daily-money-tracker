import * as React from "react"
import { cn } from "cn"
import { styles } from "./styles"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(styles.root, className)}
      {...props}
    />
  )
}

export { Label }
