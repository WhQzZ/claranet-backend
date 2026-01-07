export const chatView = (chat: any) => {
    return {
        response: chat.response.data.choices?.[0]?.message?.content || '',
        usage: chat.response.data.usage || {},
        latency: chat.latency,
    };
};
