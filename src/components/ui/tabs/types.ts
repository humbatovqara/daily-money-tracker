import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import type { VariantProps } from "class-variance-authority"
import type { tabsListVariants } from "./styles"

export type TabsListProps = TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>
