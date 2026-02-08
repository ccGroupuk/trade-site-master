"use client";
import { useState } from "react";

export default function LeadForm() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("submitting");

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);

        try {
            // In production, this URL should be set in Railway environment variables
            const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;

            if (!webhookUrl) {
                console.warn("Webhook URL not configured. Simulating success for demo.");
                // Create a slight delay to simulate network request
                await new Promise(resolve => setTimeout(resolve, 1000));
                setStatus("success");
                return;
            }

            const response = await fetch(webhookUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!response.ok) throw new Error("Submission failed");
            setStatus("success");
        } catch (error) {
            console.error(error);
            setStatus("error");
        }
    };

    if (status === "success") {
        return (
            <div className="text-center p-6 bg-green-50 text-green-700 rounded-lg">
                <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                <p>Thanks for contacting us. We will get back to you shortly.</p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                <input name="name" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                <input name="phone" type="tel" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input name="email" type="email" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Service Needed</label>
                <select name="service" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                    <option>General Enquiry</option>
                    <option>Emergency Repair</option>
                    <option>Installation</option>
                    <option>Quote</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                <textarea name="message" rows={4} className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
            </div>
            <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
            >
                {status === "submitting" ? "Sending..." : "Send Enquiry"}
            </button>
            {status === "error" && <p className="text-red-600 text-center text-sm">Something went wrong. Please try again.</p>}
        </form>
    );
}
