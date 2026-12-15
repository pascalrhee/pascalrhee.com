import React from 'react';
import type { Channel as ChannelData } from '../portfolio.ts';

export function Channel({
  name,
  channel,
}: {
  name: string;
  channel: ChannelData;
}) {
  return (
    <li className="channel-slot" data-channel-slot>
      <a
        className="channel"
        id={name === 'blog' ? 'blog-channel' : undefined}
        href={channel.href}
        data-channel={name}
        data-console-tile
      >
        {channel.image && (
          <img
            className="channel-image"
            src={channel.image.src}
            alt={channel.image.alt}
          />
        )}
        <span className="channel-label">{channel.title}</span>
      </a>
    </li>
  );
}

export function EmptyChannel() {
  return (
    <li className="channel-slot vacant" data-channel-slot aria-hidden="true" />
  );
}
