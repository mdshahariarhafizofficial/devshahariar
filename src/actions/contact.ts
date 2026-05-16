"use server";

export async function submitContact(data: { name: string; email: string; message: string }) {
  try {
    // Here you would integrate Nodemailer or Resend to send the email.
    // Example with Resend:
    // await resend.emails.send({
    //   from: 'onboarding@resend.dev',
    //   to: 'shahariar.works@gmail.com',
    //   subject: `New message from ${data.name}`,
    //   html: `<p>Email: ${data.email}</p><p>Message: ${data.message}</p>`
    // });
    
    // Simulating delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log("Contact form submitted:", data);
    
    return { success: true };
  } catch (error) {
    console.error("Failed to submit contact:", error);
    return { success: false, error: "Failed to send message" };
  }
}
