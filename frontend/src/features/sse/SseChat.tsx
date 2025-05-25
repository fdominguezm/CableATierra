// // import { useEffect, useMemo, useState } from 'react'
// // import { SseMessageDTO } from 'src/features/sse/SseMessageDto';

// // interface Props {
// //     userId: string;
// // }

// // export default function SseChat({ userId }: Props) {
// //     const [messages, setMessages] = useState<SseMessageDTO[]>([]);

// //     useEffect(() => {
// //         const es = new EventSource(`http://localhost:8080/api/sse/subscribe?userId=${userId}`);

// //         es.onopen = () => console.log(">>> Connection opened!");
// //         es.onerror = (e) => {
// //             console.log("ERROR!", e);
// //             es.close();
// //         };

// //         es.addEventListener("new-message", (event: MessageEvent) => {
// //             const message = JSON.parse(event.data) as SseMessageDTO;
// //             setMessages((prev) => [...prev, message]);
// //             console.log(">>>", message);
// //         });

// //         return () => es.close();
// //     }, [userId]);

// //     // Group by sender and keep only the latest message per sender
// //     const lastMessagesBySender = useMemo(() => {
// //         const latest: { [senderId: string]: SseMessageDTO } = {};

// //         for (const message of messages) {
// //             const current = latest[message.senderId];
// //             const currentTimestamp = current ? new Date(current.timestamp).getTime() : 0;
// //             const messageTimestamp = new Date(message.timestamp).getTime();

// //             if (!current || messageTimestamp > currentTimestamp) {
// //                 latest[message.senderId] = message;
// //             }
// //         }

// //         return Object.entries(latest)
// //             .sort(([, a], [, b]) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
// //     }, [messages]);

// //     return (
// //         <div>
// //             <h2>Latest Chats for {userId}</h2>
// //             {lastMessagesBySender.map(([senderId, msg]) => (
// //                 <div key={senderId} style={{ border: '1px solid #ccc', padding: '8px', marginBottom: '8px' }}>
// //                     <h3>From: {senderId}</h3>
// //                     <p>{msg.content}</p>
// //                     <small>{new Date(msg.timestamp).toLocaleString()}</small>
// //                 </div>
// //             ))}
// //         </div>
// //     );
// // }


// import React, { useEffect, useMemo, useState } from 'react';

// export interface SseMessageDTO {
//   id: number;
//   senderId: string;
//   receiverId: string;
//   content: string;
//   timestamp: string | Date;
// }

// interface Props {
//   userId: string;
// }

// const ChatOverview: React.FC<Props> = ({ userId }) => {
//   const [messages, setMessages] = useState<SseMessageDTO[]>([]);
//   const [activeSender, setActiveSender] = useState<string | null>(null);

//   useEffect(() => {
//     const es = new EventSource(`http://localhost:8080/api/sse/subscribe?userId=${userId}`);

//     es.onopen = () => console.log(">>> Connection opened!");
//     es.onerror = (e) => {
//       console.log("ERROR!", e);
//       es.close();
//     };

//     es.addEventListener("new-message", (event: MessageEvent) => {
//       const message = JSON.parse(event.data) as SseMessageDTO;
//       setMessages((prev) => [...prev, message]);
//       console.log(">>>", message);
//     });

//     return () => es.close();
//   }, [userId]);

//   // All conversations grouped by senderId
//   const messagesBySender = useMemo(() => {
//     return messages.reduce((acc, message) => {
//       const key = message.senderId === userId ? message.receiverId : message.senderId;
//       if (!acc[key]) acc[key] = [];
//       acc[key].push(message);
//       return acc;
//     }, {} as { [participantId: string]: SseMessageDTO[] });
//   }, [messages, userId]);

//   // Latest message preview per participant
//   const latestMessages = useMemo(() => {
//     return Object.entries(messagesBySender)
//       .map(([participantId, msgs]) => {
//         const latestMsg = msgs.reduce((a, b) =>
//           new Date(a.timestamp).getTime() > new Date(b.timestamp).getTime() ? a : b
//         );
//         return [participantId, latestMsg] as [string, SseMessageDTO];
//       })
//       .sort(([, a], [, b]) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
//   }, [messagesBySender]);

//   return (
//     <div style={{ maxWidth: 600, margin: '0 auto' }}>
//       {!activeSender ? (
//         <>
//           <h2>Latest Chats for {userId}</h2>
//           {latestMessages.map(([participantId, msg]) => (
//             <div
//               key={participantId}
//               onClick={() => setActiveSender(participantId)}
//               style={{ border: '1px solid #ccc', padding: '8px', marginBottom: '8px', cursor: 'pointer' }}
//             >
//               <h3>Chat with: {participantId}</h3>
//               <p>{msg.content}</p>
//               <small>{new Date(msg.timestamp).toLocaleString()}</small>
//             </div>
//           ))}
//         </>
//       ) : (
//         <>
//           <button onClick={() => setActiveSender(null)}>← Back to chats</button>
//           <h2>Conversation with {activeSender}</h2>
//           <ul style={{ listStyle: 'none', padding: 0 }}>
//             {messagesBySender[activeSender]
//               .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
//               .map((msg) => (
//                 <li
//                   key={msg.id}
//                   style={{
//                     textAlign: msg.senderId === userId ? 'right' : 'left',
//                     marginBottom: '10px',
//                     backgroundColor: msg.senderId === userId ? '#e1f5fe' : '#fce4ec',
//                     padding: '8px',
//                     borderRadius: '8px',
//                   }}
//                 >
//                   <div>{msg.content}</div>
//                   <small>{new Date(msg.timestamp).toLocaleTimeString()}</small>
//                 </li>
//               ))}
//           </ul>
//         </>
//       )}
//     </div>
//   );
// };

// export default ChatOverview;
