import type { ComponentProps } from 'react'

import { Link } from 'react-router'

type AppLinkProps = Omit<ComponentProps<'a'>, 'href'> & { href: string }

// The only link the numerology pages use, so moving them to another router means changing just this file
const AppLink = ({ href, ...props }: AppLinkProps) => <Link to={href} {...props} />

export default AppLink
