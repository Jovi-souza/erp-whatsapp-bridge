export const WhatsappService = {
  async showSendInterface(options: { 
    phone?: string, 
    type?: 'text' | 'document', 
    content?: string, 
    filename?: string 
  }) {
    const payload = {
      phone: options.phone || "",
      type: options.type || "text",
      content: options.content || "",
      filename: options.filename || "documento.pdf"
    };

    const event = new CustomEvent('open-wpp-modal', { detail: payload });
    window.dispatchEvent(event);
  }
};