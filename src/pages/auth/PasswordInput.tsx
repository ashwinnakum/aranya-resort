import { useState, type ComponentProps } from "react"
import { Eye, EyeSlash } from "@phosphor-icons/react"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { GROUP_CLASS } from "./authShared"

/** Password field with a show / hide toggle. Pass register() props straight through. */
export function PasswordInput(props: ComponentProps<typeof InputGroupInput>) {
  const [visible, setVisible] = useState(false)
  return (
    <InputGroup className={GROUP_CLASS}>
      <InputGroupInput {...props} type={visible ? "text" : "password"} className="px-4 text-base md:text-base" />
      <InputGroupAddon align="inline-end" className="pr-2">
        <InputGroupButton
          type="button"
          size="icon-sm"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? <EyeSlash /> : <Eye />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
