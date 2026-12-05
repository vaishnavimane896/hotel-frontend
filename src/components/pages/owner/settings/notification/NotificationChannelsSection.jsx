import { Radio, Smartphone, MessageSquare, Mail, Volume2 } from "lucide-react";
import { NotifySection, ToggleRow } from "./NotifyUi";

const channels = [
  { name: "channelPush", title: "Mobile Push", desc: "Order notifications", icon: Smartphone },
  { name: "channelSms", title: "SMS Direct", desc: "Instant messages", icon: MessageSquare },
  { name: "channelEmail", title: "Email Digest", desc: "Send updates", icon: Mail },
  { name: "channelPosSound", title: "POS Audio Chime", desc: "Terminal speaker alerts", icon: Volume2 },
];

export function NotificationChannelsSection({ control, className = "" }) {
  return (
    <NotifySection
      index={2}
      icon={Radio}
      art={Smartphone}
      art2={MessageSquare}
      title="Active Delivery Channels"
      desc="Toggle preferred dispatch methods for order related alerts."
      className={className}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {channels.map((c) => (
          <ToggleRow key={c.name} control={control} {...c} />
        ))}
      </div>
    </NotifySection>
  );
}

export default NotificationChannelsSection;
