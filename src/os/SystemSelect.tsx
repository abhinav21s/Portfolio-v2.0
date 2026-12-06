import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

type Option = { value: string; label: string };

export function SystemSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
}) {
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null);
  return (
    <Select.Root
      value={"v:" + value}
      onValueChange={(key) => onChange(key.slice(2))}
    >
      <Select.Trigger
        ref={setTrigger}
        aria-label={label}
        className="system-select"
      >
        <Select.Value />
        <Select.Icon>
          <ChevronDown size={15} />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal container={trigger?.closest<HTMLElement>(".system")}>
        <Select.Content
          className="system-options"
          position="popper"
          sideOffset={4}
          collisionPadding={8}
        >
          <Select.ScrollUpButton className="option-scroll">
            <ChevronUp size={14} />
          </Select.ScrollUpButton>
          <Select.Viewport>
            {options.map((option) => (
              <Select.Item
                className="system-option"
                key={option.value}
                value={"v:" + option.value}
              >
                <Select.ItemText>{option.label}</Select.ItemText>
                <Select.ItemIndicator>
                  <Check size={14} />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
          <Select.ScrollDownButton className="option-scroll">
            <ChevronDown size={14} />
          </Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
