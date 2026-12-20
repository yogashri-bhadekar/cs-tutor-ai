(function () {
  const seqFrames = list => list.map((m, i) => ({
    msgs: list.slice(0, i + 1).map(x => ({ from: x[0], to: x[1], text: x[2], color: x[3] })),
    note: m[4],
  }));
  const seq = (label, title, actors, list, colW) =>
    ({ label, type: 'sequence', title, actors, colW, rows: list.length, frames: seqFrames(list) });

  addChapter('networks', 'net_tcp', {
    title: 'TCP/IP',
    desc: 'The layers of the internet, and how TCP and UDP deliver data.',
    tags: ['Layers', 'TCP', 'UDP'],
    lang: 'text',
    learn: [
      ['The layers', 'The TCP/IP model has four layers: Application (HTTP, DNS, SMTP), Transport (TCP, UDP), Internet (IP, ICMP) and Network Access (Ethernet, Wi-Fi). Each layer wraps the data from the layer above in its own header, which is called encapsulation.'],
      ['TCP', 'TCP is connection-oriented and reliable. It opens a connection with a three-way handshake, numbers every byte, resends lost data, delivers it in order and controls the speed (flow and congestion control). The web, email and file transfer use it.'],
      ['UDP', 'UDP is connectionless: no handshake, no retransmission and no ordering. It has less delay and overhead, but data can be lost or arrive out of order. Video calls, games, streaming and DNS queries use it.'],
    ],
    examples: [
      ['TCP versus UDP', `                TCP                       UDP
Connection      handshake first           none
Reliability     resends lost data         none
Order           guaranteed                not guaranteed
Speed           slower, more overhead     faster, less overhead
Used for        web, email, files         calls, games, streaming, DNS`],
      ['Three-way handshake', `1. Client -> Server   SYN        "I want to connect, my sequence number is 100"
2. Server -> Client   SYN-ACK    "OK, mine is 300, send 101 next"
3. Client -> Server   ACK        "Got it, send 301 next"
The connection is now open.`],
    ],
    practice: {
      task: 'List the three messages of the TCP three-way handshake in order.',
      starter: '',
      solution: 'SYN (client to server), SYN-ACK (server to client), ACK (client to server).',
    },
    challenge: {
      task: 'Why does a live video call usually use UDP instead of TCP?',
      starter: '',
      solution: 'In a live call a late packet is useless. TCP stops and waits to retransmit lost data, which adds delay, while UDP keeps going and a small loss is barely noticeable. UDP also has less overhead.',
    },
    viz: [
      seq('Three-way handshake', 'How a TCP connection is opened.', ['Client', 'Server'], [
        [0, 1, 'SYN seq=100', 'blue', 'The client wants to connect. It sends SYN (synchronize) with its starting sequence number, 100.'],
        [1, 0, 'SYN-ACK seq=300, ack=101', 'gold', 'The server agrees. It sends its own starting number, 300, and acknowledges the client by asking for 101 next.'],
        [0, 1, 'ACK ack=301', 'green', 'The client acknowledges the server. The connection is established and data can flow both ways.'],
      ], 280),
      seq('Closing', 'How a TCP connection is closed (four steps).', ['Client', 'Server'], [
        [0, 1, 'FIN', 'blue', 'The client has no more data to send, so it sends FIN.'],
        [1, 0, 'ACK', 'gold', 'The server acknowledges. It may still have data of its own to send.'],
        [1, 0, 'FIN', 'blue', 'When the server is finished, it sends its own FIN.'],
        [0, 1, 'ACK', 'green', 'The client acknowledges. The connection is closed on both sides.'],
      ], 280),
      seq('Lost packet', 'How TCP recovers when a packet is lost.', ['Sender', 'Receiver'], [
        [0, 1, 'data 1', 'blue', 'The sender sends the first piece of data.'],
        [1, 0, 'ACK 2', 'green', 'The receiver acknowledges it and asks for piece 2 next.'],
        [0, 1, 'data 2 (lost)', 'red', 'Piece 2 is sent but is lost on the way. The receiver never sees it.'],
        [0, 1, 'data 2 again', 'gold', 'No ACK arrives before the timer runs out, so the sender sends piece 2 again.'],
        [1, 0, 'ACK 3', 'green', 'This time it arrives and is acknowledged. TCP made the lossy network look reliable.'],
      ], 280),
    ],
  });

  addChapter('networks', 'net_http', {
    title: 'HTTP and HTTPS',
    desc: 'Requests, responses, status codes and encryption.',
    tags: ['Methods', 'Status codes', 'TLS'],
    lang: 'text',
    learn: [
      ['Request and response', 'A client sends a request (a method, a URL, headers and sometimes a body) and the server sends back a response (a status code, headers and a body). HTTP is stateless: every request is independent, so cookies and tokens carry login state.'],
      ['Methods and status codes', 'GET reads, POST creates, PUT replaces, PATCH changes part and DELETE removes. Status codes: 2xx success (200 OK, 201 Created), 3xx redirect (301, 304), 4xx client error (400, 401, 403, 404) and 5xx server error (500, 503).'],
      ['HTTPS', 'HTTPS is HTTP carried inside TLS. The server proves its identity with a certificate from a trusted authority, both sides agree on a secret session key using public-key cryptography, and then the data is encrypted with fast symmetric encryption. HTTP uses port 80 and HTTPS uses port 443.'],
    ],
    examples: [
      ['A request and a response', `GET /index.html HTTP/1.1
Host: example.com
Accept: text/html

HTTP/1.1 200 OK
Content-Type: text/html
Content-Length: 1256

<html> ... </html>`],
      ['Common status codes', `200 OK              success
201 Created         a new resource was made
301 Moved           the page has a new address
400 Bad Request     the request is malformed
401 Unauthorized    not logged in
403 Forbidden       logged in but not allowed
404 Not Found       no such page
500 Server Error    the server failed`],
    ],
    practice: {
      task: 'Which HTTP status code means the page was not found, and which class of codes means a server error?',
      starter: '',
      solution: '404 means not found. The 5xx class (500 to 599) means a server error.',
    },
    challenge: {
      task: 'A logged-in user opening an admin page gets 403, while a logged-out user gets 401. Explain the difference.',
      starter: '',
      solution: '401 means the user is not authenticated: no valid credentials were given. 403 means the server knows who the user is, but that user does not have permission for this resource.',
    },
    viz: [
      seq('Request and response', 'Two HTTP requests to the same server.', ['Browser', 'Server'], [
        [0, 1, 'GET /index.html', 'blue', 'The browser sends a request: the method (GET), the path and headers such as Host.'],
        [1, 0, '200 OK + HTML', 'green', 'The server replies with a status code (200 means success), headers and the page in the body.'],
        [0, 1, 'GET /missing', 'blue', 'Another request, this time for a page that does not exist.'],
        [1, 0, '404 Not Found', 'red', 'The server answers 404. HTTP is stateless, so this request was handled separately from the first one.'],
      ], 300),
      seq('HTTPS handshake', 'A simplified TLS handshake before any data is sent.', ['Client', 'Server'], [
        [0, 1, 'ClientHello', 'blue', 'The client lists the encryption methods it supports and sends its half of a key exchange.'],
        [1, 0, 'ServerHello + certificate', 'gold', 'The server picks a method, sends its half of the key exchange and its certificate, which proves who it is.'],
        [0, 1, 'Finished', 'blue', 'The client checks the certificate against trusted authorities. Both sides now compute the same secret session key without ever sending it.'],
        [0, 1, 'GET (encrypted)', 'green', 'From now on everything is encrypted with that key. Anyone listening sees only scrambled data.'],
        [1, 0, '200 OK (encrypted)', 'green', 'The response is encrypted too. This is HTTPS: HTTP inside TLS.'],
      ], 300),
    ],
  });

  addChapter('networks', 'net_dns', {
    title: 'DNS',
    desc: 'How names like example.com become IP addresses.',
    tags: ['Resolver', 'Records', 'TTL'],
    lang: 'text',
    learn: [
      ['What DNS does', 'People remember names but computers route by IP address. DNS (the Domain Name System) is the internet phonebook that turns a name such as www.example.com into an address such as 192.0.2.10.'],
      ['The lookup', 'Your device asks a recursive resolver, which checks its cache first. If it has no answer it asks a root server (which points to the .com servers), then the TLD server (which points to the domain name server), then the authoritative server, which gives the real answer. The resolver caches it for the record TTL.'],
      ['Record types', 'A maps a name to an IPv4 address and AAAA to an IPv6 address. CNAME is an alias for another name, MX names the mail servers, NS names the authoritative name servers and TXT holds text such as verification codes.'],
    ],
    examples: [
      ['Looking up a name', `nslookup www.example.com
Name:    www.example.com
Address: 192.0.2.10`],
      ['Example records', `www.example.com.   300   A      192.0.2.10
shop.example.com.  300   CNAME  www.example.com.
example.com.       3600  MX     10 mail.example.com.

The number after the name is the TTL: how many seconds a resolver may cache the answer.`],
    ],
    practice: {
      task: 'Name the three kinds of DNS server a recursive resolver may contact, in order, to resolve www.example.com.',
      starter: '',
      solution: 'The root server, then the TLD (.com) server, then the authoritative server for example.com.',
    },
    challenge: {
      task: 'You change a website to a new IP address, but some users still reach the old server for a while. Explain why and how to shorten the delay.',
      starter: '',
      solution: 'DNS answers are cached for the record TTL, so resolvers keep returning the old IP until it expires. Lower the TTL (for example to 300 seconds) well before the change, so caches expire quickly.',
    },
    viz: [
      seq('Full lookup', 'Resolving www.example.com when nothing is cached.', ['Client', 'Resolver', 'Root', 'TLD (.com)', 'Authoritative'], [
        [0, 1, 'www.example.com?', 'blue', 'Your device asks its recursive resolver (from your ISP, or a public one such as 8.8.8.8) for the address of www.example.com. Its cache is empty.'],
        [1, 2, 'who knows .com?', 'blue', 'The resolver asks a root server. The root does not know the address, but it knows who handles .com.'],
        [2, 1, 'ask the .com servers', 'gold', 'The root server replies with the addresses of the .com TLD servers.'],
        [1, 3, 'example.com?', 'blue', 'The resolver asks a .com TLD server.'],
        [3, 1, 'ask example.com NS', 'gold', 'The TLD server replies with the authoritative name server for example.com.'],
        [1, 4, 'www.example.com?', 'blue', 'The resolver asks the authoritative server, which owns the answer.'],
        [4, 1, '192.0.2.10 (A record)', 'green', 'The authoritative server returns the IP address. This is the real answer.'],
        [1, 0, '192.0.2.10', 'green', 'The resolver returns the address to your device and caches it for the TTL, so the next lookup is instant.'],
      ], 170),
      seq('Cached lookup', 'The same lookup a moment later.', ['Client', 'Resolver'], [
        [0, 1, 'www.example.com?', 'blue', 'The client asks the resolver again.'],
        [1, 0, '192.0.2.10 (from cache)', 'green', 'The resolver already has the answer, so it replies immediately without asking root, TLD or authoritative servers. It keeps doing this until the TTL runs out.'],
      ], 300),
    ],
  });

  const subnets = {
    'Splitting 192.168.1.0/24 into four /26 subnets': {
      cols: ['Subnet', 'Usable hosts', 'Broadcast'],
      rows: [['192.168.1.0/26', '.1 to .62', '.63'], ['192.168.1.64/26', '.65 to .126', '.127'], ['192.168.1.128/26', '.129 to .190', '.191'], ['192.168.1.192/26', '.193 to .254', '.255']],
    },
  };
  const bits = (s) => s.split('');
  const net = { 0: 'blue', 1: 'blue', 2: 'gold', 3: 'gold', 4: 'gold', 5: 'gold', 6: 'gold', 7: 'gold' };
  const all = c => ({ 0: c, 1: c, 2: c, 3: c, 4: c, 5: c, 6: c, 7: c });

  addChapter('networks', 'net_ip', {
    title: 'IP Addressing',
    desc: 'IPv4 addresses, subnet masks and CIDR.',
    tags: ['IPv4', 'Subnets', 'CIDR'],
    lang: 'text',
    learn: [
      ['IPv4 addresses', 'An IPv4 address is 32 bits, written as four decimal numbers (octets) from 0 to 255, such as 192.168.1.10. One part of the address identifies the network and the rest identifies the host. IPv6 uses 128 bits written in hexadecimal.'],
      ['Masks and CIDR', 'A subnet mask marks which bits are the network part. In CIDR notation /24 means the first 24 bits are network bits (255.255.255.0). A network has 2^(32 - prefix) addresses, and usable hosts are that minus 2, because the first address is the network address and the last is the broadcast address.'],
      ['Private addresses and NAT', 'The ranges 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 are private and not routed on the internet. NAT lets many private devices share one public address. 127.0.0.1 is the loopback address that points back to your own machine.'],
    ],
    examples: [
      ['A /24 network', `192.168.1.0/24
Network bits = 24, host bits = 8
Addresses = 2^8 = 256, usable hosts = 256 - 2 = 254
Network address 192.168.1.0, broadcast 192.168.1.255, hosts .1 to .254`],
      ['Splitting into /26 subnets', `/26 means 6 host bits: 2^6 = 64 addresses per subnet, 62 usable.
192.168.1.0/24 splits into:
192.168.1.0/26     hosts .1  to .62    broadcast .63
192.168.1.64/26    hosts .65 to .126   broadcast .127
192.168.1.128/26   hosts .129 to .190  broadcast .191
192.168.1.192/26   hosts .193 to .254  broadcast .255`],
    ],
    practice: {
      task: 'How many usable host addresses does a /27 network have?',
      starter: '',
      solution: 'A /27 has 5 host bits, so 2^5 = 32 addresses. Minus the network and broadcast addresses, that is 30 usable hosts.',
    },
    challenge: {
      task: 'For the address 192.168.10.77/26, find the network address, the broadcast address and the usable host range.',
      starter: '',
      solution: 'A /26 has blocks of 64 addresses. 77 lies in the block 64 to 127. Network address 192.168.10.64, broadcast 192.168.10.127, usable hosts 192.168.10.65 to 192.168.10.126.',
    },
    viz: [
      {
        label: 'Network and host bits', type: 'array', title: 'The last octet of 192.168.1.77 with a /26 mask. Each box is one bit.',
        cells: bits('01001101'),
        frames: [
          { hl: net, note: '77 is 01001101 in binary. With /26, the 24 bits of the first three octets plus the first 2 bits of this octet are the network part (blue). The remaining 6 bits are the host part (gold).' },
          { cells: bits('11000000'), hl: net, note: 'The /26 mask has 26 ones. In the last octet that is 11000000 (192).' },
          { cells: bits('01000000'), hl: all('green'), note: 'Network address = IP AND mask. Keep the network bits and set the host bits to 0: 01000000 = 64, so 192.168.1.64.' },
          { cells: bits('01111111'), hl: all('green'), note: 'Broadcast address: keep the network bits and set every host bit to 1: 01111111 = 127, so 192.168.1.127. Usable hosts are .65 to .126, which is 62 addresses (2^6 - 2).' },
        ],
      },
      {
        label: 'Subnets', type: 'tables', title: 'One /24 network cut into four equal /26 subnets.', tables: subnets,
        frames: [
          { note: 'A /24 has 256 addresses. Borrowing 2 host bits makes 4 subnets of 64 addresses each.' },
          { hl: { 'Splitting 192.168.1.0/24 into four /26 subnets': [0] }, note: 'First subnet: 192.168.1.0 to .63. The first address is the network address and the last (.63) is the broadcast, so 62 hosts.' },
          { hl: { 'Splitting 192.168.1.0/24 into four /26 subnets': [1] }, note: 'Second subnet starts where the first ended: .64 to .127.' },
          { hl: { 'Splitting 192.168.1.0/24 into four /26 subnets': [2, 3] }, note: 'The third (.128 to .191) and fourth (.192 to .255) follow. Every subnet has 62 usable hosts.' },
        ],
      },
    ],
  });

  addChapter('networks', 'net_proto', {
    title: 'Network Protocols',
    desc: 'The OSI model, ports and the protocols that run a network.',
    tags: ['OSI', 'DHCP', 'ARP'],
    lang: 'text',
    learn: [
      ['The OSI model', 'The OSI model has seven layers: Application, Presentation, Session, Transport, Network, Data Link and Physical. Each layer talks to the same layer on the other machine. Going down, data is wrapped in a header at each layer (encapsulation), and going up it is unwrapped.'],
      ['Common protocols', 'HTTP and HTTPS carry the web, FTP and SFTP carry files, SMTP, IMAP and POP3 carry email, DNS finds addresses, DHCP gives devices an IP address automatically, ARP finds a MAC address from an IP address on the local network, ICMP reports errors (ping uses it) and SSH gives secure remote login.'],
      ['Ports', 'A port number identifies the service on a machine: 80 HTTP, 443 HTTPS, 22 SSH, 25 SMTP, 53 DNS and 21 FTP. An IP address plus a port identifies one end of a connection.'],
    ],
    examples: [
      ['Joining Wi-Fi and opening a site', `1. DHCP   the laptop asks for and gets an IP address
2. ARP    it finds the router's MAC address on the local network
3. DNS    it turns example.com into an IP address
4. TCP    three-way handshake with the server
5. TLS    the encrypted session is agreed
6. HTTP   the request and response travel inside it`],
      ['Protocol and port', `HTTP    80       HTTPS   443
SSH     22       FTP     21
SMTP    25       DNS     53 (UDP and TCP)`],
    ],
    practice: {
      task: "Which protocol gives your phone an IP address when it joins Wi-Fi, and which protocol finds the router's MAC address from its IP address?",
      starter: '',
      solution: 'DHCP assigns the IP address. ARP finds the MAC address that belongs to an IP address on the local network.',
    },
    challenge: {
      task: 'List, in order, the protocols involved when you open https://example.com on a newly connected laptop.',
      starter: '',
      solution: 'DHCP (get an IP address), ARP (find the router MAC address), DNS (resolve the name), the TCP handshake, the TLS handshake, then HTTP request and response inside the encrypted session.',
    },
    viz: {
      type: 'tables', title: 'Sending a web request down the layers. Each layer wraps the data in its own header.',
      tables: {
        'OSI model': {
          cols: ['Layer', 'Name', 'Protocol examples', 'Data unit'],
          rows: [[7, 'Application', 'HTTP, DNS, SMTP', 'Data'], [6, 'Presentation', 'TLS, encoding', 'Data'], [5, 'Session', 'Sessions, RPC', 'Data'], [4, 'Transport', 'TCP, UDP', 'Segment'], [3, 'Network', 'IP, ICMP', 'Packet'], [2, 'Data Link', 'Ethernet, Wi-Fi, ARP', 'Frame'], [1, 'Physical', 'Cables, radio', 'Bits']],
        },
      },
      frames: [
        { hl: { 'OSI model': [0] }, note: 'Layer 7: the browser creates an HTTP request.' },
        { hl: { 'OSI model': [1, 2] }, note: 'Layers 6 and 5: the data is encrypted (TLS) and the session is managed.' },
        { hl: { 'OSI model': [3] }, note: 'Layer 4: TCP splits the data into segments and adds port numbers and sequence numbers.' },
        { hl: { 'OSI model': [4] }, note: 'Layer 3: IP adds the source and destination IP addresses. The unit is now a packet.' },
        { hl: { 'OSI model': [5] }, note: 'Layer 2: Ethernet or Wi-Fi adds the MAC addresses of the next device. The unit is now a frame.' },
        { hl: { 'OSI model': [6] }, note: 'Layer 1: the frame becomes electrical, light or radio signals (bits) on the wire or in the air.' },
        { hl: { 'OSI model': [0, 1, 2, 3, 4, 5, 6] }, note: 'The receiver goes back up the layers, and each layer removes its own header, until the server application gets the original request.' },
      ],
    },
  });
})();