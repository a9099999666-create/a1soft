import { ChannelIcon } from "@/components/channel-icon";
import { channels } from "@/lib/contacts";
import { copy, type Lang } from "@/lib/i18n";

export function Channels({ lang }: { lang: Lang }) {
  const unavailable = copy[lang].channelUnavailable;

  return (
    <ul className="channels">
      {channels.map((channel) => {
        const href = channel.href;
        const label = href
          ? channel[lang]
          : `${channel[lang]} — ${unavailable}`;

        const body = (
          <>
            <span className="channel-orb" aria-hidden />
            <ChannelIcon id={channel.id} />
            <span className="channel-name">{channel[lang]}</span>
            {href ? (
              <span className="channel-trail" aria-hidden>
                <span className="channel-pulse" />
              </span>
            ) : (
              <span className="channel-status">{unavailable}</span>
            )}
          </>
        );

        return (
          <li key={channel.id}>
            {href ? (
              <a
                className="channel"
                href={href}
                aria-label={label}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {body}
              </a>
            ) : (
              <span className="channel is-off" aria-label={label}>
                {body}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
