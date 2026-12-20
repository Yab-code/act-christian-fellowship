import { setMemberRole } from "@/app/actions/admin";
import { requireRole } from "@/lib/auth";
import { formatDate } from "@/lib/format";
import { getLanguage, getT } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import { ROLES, type MemberRow } from "@/lib/types";
import type { DictionaryKey } from "@/lib/i18n/dictionary";

export default async function AdminMembersPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requireRole(["admin"], "/admin/members");
  const { error: actionError } = await searchParams;
  const supabase = await createClient();
  const [{ data, error }, language, t] = await Promise.all([
    supabase.rpc("admin_list_members"),
    getLanguage(),
    getT(),
  ]);
  const members = (data ?? []) as MemberRow[];

  return (
    <>
      <h2 className="section-title mt-0">{t("admin_members")} ({members.length})</h2>
      {(actionError || error) && <p className="notice-error">{actionError ?? error?.message}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-surface-container-high">
              <th className="py-2 pr-4">{t("display_name")}</th>
              <th className="py-2 pr-4">{t("email")}</th>
              <th className="py-2 pr-4">{t("joined")}</th>
              <th className="py-2">{t("your_role")}</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b border-surface-container-high">
                <td className="py-2 pr-4">{member.display_name}</td>
                <td className="py-2 pr-4">{member.email}</td>
                <td className="py-2 pr-4">{formatDate(member.created_at, language)}</td>
                <td className="py-2">
                  <form action={setMemberRole} className="flex gap-2">
                    <input type="hidden" name="user_id" value={member.id} />
                    <select className="input py-1" name="role" defaultValue={member.role} aria-label={t("change_role")}>
                      {ROLES.map((role) => (
                        <option key={role} value={role}>{t(`role_${role}` as DictionaryKey)}</option>
                      ))}
                    </select>
                    <button className="btn">
                      {t("save")}
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
