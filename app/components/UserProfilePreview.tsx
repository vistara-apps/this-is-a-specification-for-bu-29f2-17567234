"use client";

import { User } from '../types';

interface UserProfilePreviewProps {
  user: User;
  variant?: 'small' | 'medium';
}

export function UserProfilePreview({ user, variant = 'medium' }: UserProfilePreviewProps) {
  const isSmall = variant === 'small';
  
  return (
    <div className="flex items-center gap-3">
      <div className={`${isSmall ? 'w-8 h-8' : 'w-12 h-12'} bg-primary rounded-full flex items-center justify-center text-white font-bold`}>
        {user.displayName.charAt(0)}
      </div>
      <div>
        <h4 className={`font-medium text-text ${isSmall ? 'text-sm' : 'text-base'}`}>
          {user.displayName}
        </h4>
        {!isSmall && user.bio && (
          <p className="text-sm text-muted truncate max-w-xs">{user.bio}</p>
        )}
        {user.location && (
          <p className="text-xs text-muted">{user.location}</p>
        )}
      </div>
    </div>
  );
}
