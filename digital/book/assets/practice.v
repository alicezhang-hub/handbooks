// Verilog-2001 | Digital handbook | Compile the full file for shared modules.
// @ 基本门、全加器与两种进位
module fa(input a,b,ci, output s,co);
 wire p,g,h;
 xor(p,a,b); xor(s,p,ci);
 and(g,a,b); and(h,p,ci); or(co,g,h);
endmodule

module ripple4(input [3:0] a,b,input ci,output [3:0] s,output co);
 wire [4:0] c;
 assign c[0]=ci;
 genvar i;
 generate for(i=0;i<4;i=i+1) begin:bitadd
   fa u(a[i],b[i],c[i],s[i],c[i+1]);
 end endgenerate
 assign co=c[4];
endmodule

module cla4(input [3:0] a,b,input ci,output [3:0] s,output co);
 wire [3:0] p=a^b, g=a&b;
 wire c1=g[0]|(p[0]&ci);
 wire c2=g[1]|(p[1]&g[0])|((&p[1:0])&ci);
 wire c3=g[2]|(p[2]&g[1])|((&p[2:1])&g[0])|((&p[2:0])&ci);
 assign co=g[3]|(p[3]&g[2])|((&p[3:2])&g[1])
          |((&p[3:1])&g[0])|((&p)&ci);
 assign s=p^{c3,c2,c1,ci};
endmodule

module add4(input [3:0] a,b,input ci,output [3:0] s,output co);
 assign {co,s}={1'b0,a}+{1'b0,b}+ci;
endmodule
// @ 低有效译码、全加器和扩展
module dec138(input [2:0] a,input g1,g2an,g2bn,output [7:0] yn);
 assign yn=(g1 && !g2an && !g2bn) ? ~(8'b1<<a) : 8'hff;
endmodule

module fa138(input a,b,ci,output s,co);
 wire [7:0] y;
 dec138 u({a,b,ci},1'b1,1'b0,1'b0,y);
 assign s=~&{y[1],y[2],y[4],y[7]};
 assign co=~&{y[3],y[5],y[6],y[7]};
endmodule

module dec524(input [4:0] a,output [23:0] yn);
 dec138 u0(a[2:0],1'b1,a[4],a[3],yn[7:0]);
 dec138 u1(a[2:0],a[3],a[4],1'b0,yn[15:8]);
 dec138 u2(a[2:0],a[4],a[3],1'b0,yn[23:16]);
endmodule
// @ 比较器级联
module cmp4(input [3:0] a,b,input [2:0] cascade,output [2:0] gse);
 assign gse=(a>b)?3'b100:(a<b)?3'b010:cascade;
endmodule

module cmp24(input [23:0] a,b,output [2:0] structural,behavioral);
 wire [2:0] c[0:6];
 assign c[0]=3'b001;
 genvar i;
 generate for(i=0;i<6;i=i+1) begin:stage
   cmp4 u(a[i*4+:4],b[i*4+:4],c[i],c[i+1]);
 end endgenerate
 assign structural=c[6];
 assign behavioral={a>b,a<b,a==b};
endmodule
// @ 选择、三态与七段显示
module mux4(input [3:0] d,input [1:0] sel,output reg y);
 always @* begin
   case(sel)
    0:y=d[0]; 1:y=d[1]; 2:y=d[2]; 3:y=d[3];
    default:y=1'b0;
   endcase
 end
endmodule

module tri8(input [7:0] d,input en,output [7:0] bus);
 assign bus=en?d:8'bz;
endmodule

module seg7(input [3:0] bcd,output reg [6:0] seg);
 always @* case(bcd)
  0:seg=7'b1111110; 1:seg=7'b0110000;
  2:seg=7'b1101101; 3:seg=7'b1111001;
  4:seg=7'b0110011; 5:seg=7'b1011011;
  6:seg=7'b1011111; 7:seg=7'b1110000;
  8:seg=7'b1111111; 9:seg=7'b1111011;
  default:seg=7'b0000000;
 endcase
endmodule

module display_n(input [3:0] bcd,output [6:0] seg_n);
 wire [6:0] on;
 seg7 u(.bcd(bcd),.seg(on));
 assign seg_n=~on;
endmodule
// @ RS、同步 D 与两种 JK
module rs_ff(input clk,r,s,output reg q);
 always @(posedge clk) case({r,s})
  2'b10:q<=0; 2'b01:q<=1; 2'b11:q<=1'bx;
 endcase
endmodule

module d_ff(input clk,rst,d,output reg q);
 always @(posedge clk)
   if(rst) q<=0; else q<=d;
endmodule

module jk_sync(input clk,rst,set1,j,k,output reg q);
 always @(posedge clk)
   if(rst) q<=0;
   else if(set1) q<=1;
   else q<=(j&~q)|(~k&q);
endmodule

module jk_async(input clk,rn,sn,j,k,output reg q);
 always @(negedge clk or negedge rn or negedge sn)
   if(!rn) q<=0;
   else if(!sn) q<=1;
   else q<=(j&~q)|(~k&q);
endmodule
// @ 移位、环形、374 与 595
module shift8(input clk,rst,d,output reg [7:0] q,ring);
 always @(posedge clk)
   if(rst) begin q<=0; ring<=8'b1; end
   else begin q<={q[6:0],d}; ring<={ring[6:0],ring[7]}; end
endmodule

module reg374(input clk,oe_n,input [7:0] d,output [7:0] y);
 reg [7:0] q;
 always @(posedge clk) q<=d;
 assign y=oe_n?8'bz:q;
endmodule

module hc595(input shcp,stcp,mr_n,oe_n,ds,output [7:0] y,output serial);
 reg [7:0] sh,store;
 always @(posedge shcp or negedge mr_n)
   if(!mr_n) sh<=0; else sh<={sh[6:0],ds};
 always @(posedge stcp) store<=sh;
 assign y=oe_n?8'bz:store;
 assign serial=sh[7];
endmodule
// @ 置数计数器、JK 十进制与 M 序列
module hex16(input clk,rn,load,input [3:0] d,output reg [3:0] q);
 always @(posedge clk or negedge rn)
   if(!rn) q<=0;
   else if(load) q<=d;
   else q<=q+1'b1;
endmodule

module bcd_jk(input clk,rst,output [3:0] q);
 wire [3:0] t={q[0]&(q[3]|(q[2]&q[1])),q[1]&q[0],q[0]&~q[3],1'b1};
 genvar i;
 generate for(i=0;i<4;i=i+1) begin:stage
   jk_sync u(clk,rst,1'b0,t[i],t[i],q[i]);
 end endgenerate
endmodule

module m31(input clk,rst,en,output dm);
 reg [4:0] q;
 always @(posedge clk)
   if(rst) q<=5'b00001;
   else if(en) q<={q[3:0],q[4]^q[2]};
 assign dm=q[4];
endmodule
// @ 可再触发低脉冲
module pulse8(input clk,rst,pul,output dwp);
 reg prev;
 reg [3:0] left;
 always @(posedge clk)
   if(rst) begin prev<=0; left<=0; end
   else begin
     prev<=pul;
     if(pul && !prev) left<=8;
     else if(left!=0) left<=left-1'b1;
   end
 assign dwp=(left==0);
endmodule
// @ 教材状态图转代码
module fsm811(input clk,rst,input [1:0] x,output reg [1:0] z);
 localparam A=0,B=1,C=2;
 reg [1:0] q,n;
 always @(posedge clk)
   if(rst) q<=A; else q<=n;
 always @* begin
   n=q; z=0;
   case(q)
    A:if(x==1) begin n=B;z=1;end
      else if(x==2) begin n=C;z=2;end
    B:if(x==2) begin n=A;z=1;end
      else if(x==1) begin n=C;z=2;end
    C:if(x==1) begin n=A;z=3;end
    default:n=A;
   endcase
 end
endmodule
// @ 交通灯
module traffic(input clk,rst,tick,apply_ns,apply_ew,
               output [2:0] ns,ew);
 reg [1:0] q;
 reg [7:0] sec;
 reg extend;
 wire request=q[1]?apply_ew:apply_ns;
 wire [7:0] last=q[0]?29:((extend||request)?179:119);
 always @(posedge clk)
   if(rst) begin q<=0;sec<=0;extend<=0;end
   else if(tick && sec==last) begin
     q<=q+1'b1;sec<=0;extend<=0;
   end else begin
     if(tick) sec<=sec+1'b1;
     if(!q[0] && request) extend<=1;
   end
 assign ns=q[1]?3'b100:(q[0]?3'b010:3'b001);
 assign ew=!q[1]?3'b100:(q[0]?3'b010:3'b001);
endmodule
// @ 五位分组判决
module group5(input clk,rst,x,output z);
 reg [2:0] pos,ones;
 assign z=!rst && pos==4 && (ones+x>=3);
 always @(posedge clk)
   if(rst || pos==4) begin pos<=0; ones<=0; end
   else begin pos<=pos+1'b1; ones<=ones+x; end
endmodule
// @ 售货机
module vend(input clk,rst,coin,cancel,input [2:0] buy,
            output [2:0] ready,output reg [2:0] sale,
            output reg [2:0] refund);
 reg [2:0] bal;
 assign ready={bal>=4,bal>=3,bal>=1};
 always @(posedge clk) begin
   sale<=0; refund<=0;
   if(rst) bal<=0;
   else if(cancel) begin refund<=bal; bal<=0; end
   else if(buy[2] && ready[2]) begin sale<=4; bal<=bal-4; end
   else if(buy[1] && ready[1]) begin sale<=2; bal<=bal-3; end
   else if(buy[0] && ready[0]) begin sale<=1; bal<=bal-1; end
   else if(coin) begin
     if(bal<4) bal<=bal+1'b1; else refund<=1;
   end
 end
endmodule
// @ RAM 与按键
module ram16(input clk,we,input [3:0] addr,input [7:0] d,output [7:0] q);
 reg [7:0] mem[0:15];
 always @(posedge clk) if(we) mem[addr]<=d;
 assign q=mem[addr];
endmodule

module key_led #(parameter N=500000)
 (input clk,rst,key_n,output led_n);
 reg meta,sync,stable,on;
 integer cnt;
 always @(posedge clk)
   if(rst) begin meta<=1;sync<=1;stable<=1;on<=0;cnt<=0;end
   else begin
     meta<=key_n; sync<=meta;
     if(sync==stable) cnt<=0;
     else if(cnt==N-1) begin
       stable<=sync;cnt<=0;
       if(!sync) on<=~on;
     end else cnt<=cnt+1;
   end
 assign led_n=~on;
endmodule
// @ 液位显示与超限报警
module liquid(input [9:1] s,output [6:0] gfedcba,output led);
 integer i;
 reg [3:0] height;
 wire [6:0] seg;
 always @* begin
   height=0;
   for(i=1;i<=9;i=i+1)
     if(s[i]) height=i;
 end
 seg7 display_height(height,seg);
 assign gfedcba={seg[0],seg[1],seg[2],seg[3],seg[4],seg[5],seg[6]};
 assign led=s[9];
endmodule
