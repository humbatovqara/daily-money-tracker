import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"

export type AvatarProps = AvatarPrimitive.Root.Props & {
  size?: "default" | "sm" | "lg"
}
