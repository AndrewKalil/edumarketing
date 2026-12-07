import { createServiceClient } from "../_shared/auth.ts";
import { preflightResponse } from "../_shared/cors.ts";
import { sendEmail } from "../_shared/email.ts";
import { ENV_CONTACT_IP_SALT, ENV_CONTACT_TO } from "./constants.ts";
import { handleContact } from "./handler.ts";
import type { ContactDeps } from "./handler.types.ts";

const buildDeps = (): ContactDeps => {
  const service = createServiceClient();
  return {
    getSchool: async (slug) => {
      const { data, error } = await service
        .from("schools")
        .select("id, name, school_profiles(email, contact_topics)")
        .eq("slug", slug)
        .eq("is_active", true)
        .maybeSingle();
      if (error) throw error;
      if (!data) return null;
      const profile = Array.isArray(data.school_profiles)
        ? data.school_profiles[0]
        : data.school_profiles;
      return {
        id: data.id,
        name: data.name,
        email: profile?.email ?? null,
        contactTopics: profile?.contact_topics ?? [],
      };
    },
    recentCount: async (schoolId, ipHash) => {
      const { data, error } = await service.rpc("contact_recent_count", {
        p_school: schoolId,
        p_ip_hash: ipHash,
      });
      if (error) throw error;
      return data ?? 0;
    },
    storeMessage: async (input) => {
      const { data, error } = await service
        .from("messages")
        .insert({
          school_id: input.schoolId,
          name: input.name,
          email: input.email,
          phone: input.phone ?? null,
          topic: input.topic,
          body: input.body,
          ip_hash: input.ipHash,
        })
        .select("id")
        .single();
      if (error) throw error;
      return data;
    },
    markEmailed: async (messageId) => {
      const { error } = await service
        .from("messages")
        .update({ was_emailed: true })
        .eq("id", messageId);
      if (error) throw error;
    },
    sendEmail,
    salt: Deno.env.get(ENV_CONTACT_IP_SALT) ?? "",
    fallbackTo: Deno.env.get(ENV_CONTACT_TO) ?? "",
  };
};

Deno.serve((request: Request) => {
  if (request.method === "OPTIONS") return preflightResponse(request);
  return handleContact(request, buildDeps());
});
