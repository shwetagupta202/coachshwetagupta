<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Public contact submissions use a validated TanStack server function and a service-role-only atomic database RPC for rate limiting and storage, so visitors cannot access submitted messages.
- Contact validation is shared between browser and server to keep field limits consistent.
- Keep enrolment on the dedicated `/enrol` route and reuse outbound contact destinations from editable site content, so changing the enquiry handoff stays simple.
- Give standalone content destinations dedicated TanStack routes and keep their titles, copy, and outbound links in editable site content so navigation stays direct and updates remain simple.
