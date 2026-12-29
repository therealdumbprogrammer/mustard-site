/* ===== explanation formatting (all seeds + simulators) =====
   The words themselves are unchanged. This only gives them room:
   labels become small headings on their own line, the explanation
   sits below in short paragraphs, and enumerations become lists. */
(function(){
  "use strict";

  var LABELS = [
    {name:"meaning confidence",    head:"How sure is this meaning?", confidence:true,
     hint:"How sure readers and scholars can be about what this name or word means in its original language."},
    {name:"compound-name status",  head:"About the compound name"},
    {name:"adapted counters",      head:"About these counters"},
    {name:"badged thematic echo",  head:"About this badge"},
    {name:"badged thematic",       head:"About this badge"},
    {name:"speculation warning",   head:"Speculation — read with care"},
    {name:"speculation",           head:"Speculation — read with care"},
    {name:"labelled honestly",     head:"Labelled honestly"},
    {name:"a caution",             head:"A caution"},
    {name:"caution",               head:"A caution"},
    {name:"what is not debated",   head:"What is not debated"},
    {name:"what is debated",       head:"What is debated"},
    {name:"what is certain",       head:"What is certain"},
    {name:"debated",               head:"What is debated"},
    {name:"pastoral care",         head:"Pastoral care"},
    {name:"historical note",       head:"Historical note"},
    {name:"background",            head:"Background"},
    {name:"translations compared", head:"Translations compared"},
    {name:"translation",           head:"Translation"},
    {name:"context",               head:"Context"},
    {name:"note",                  head:"Note"}
  ];

  function esc(s){
    return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  }
  function cap(s){
    return s.replace(/^([a-zà-öø-ÿ])/,function(m,b){return b.toUpperCase();});
  }

  /* Split into sentences without breaking abbreviations, verse
     references, decimals or initials. Inline tags are protected. */
  function sentences(text){
    var tags=[];
    var t=String(text).replace(/<[^>]+>/g,function(m){
      tags.push(m); return "\u0002"+(tags.length-1)+"\u0003";
    });
    t=t.replace(/\s+/g," ").trim();
    var DOT="\u0001";
    t=t.replace(/\b(e\.g|i\.e|vs|approx|cf|etc|St|Dr|Mr|Mrs|Ms|No|Fig|Gen|Exod|Lev|Num|Deut|Josh|Judg|Sam|Kgs|Chron|Ps|Prov|Eccl|Isa|Jer|Ezek|Dan|Matt|Rom|Cor|Gal|Eph|Phil|Col|Thess|Tim|Heb|Pet|Rev)\.(?=\s)/g,"$1"+DOT);
    t=t.replace(/\bc\.(?=\s*(?:AD|BC|\d))/g,"c"+DOT);
    t=t.replace(/(\d)\.(\d)/g,"$1"+DOT+"$2");
    t=t.replace(/\b([A-Z])\.(?=\s+[A-Z][a-z])/g,"$1"+DOT);
    var out=[],start=0,i,ch,next,after;
    for(i=0;i<t.length;i++){
      ch=t.charAt(i);
      if(ch!=="."&&ch!=="!"&&ch!=="?"&&ch!=="…") continue;
      var j=i+1;
      while(j<t.length&&"”’\"')\u0003]".indexOf(t.charAt(j))>-1) j++;
      if(j>=t.length) break;
      if(t.charAt(j)!==" ") continue;
      after=t.slice(j+1);
      next=after.replace(/^[\u0002\d\u0003\s]+/,"");
      if(!next) break;
      var c0=next.charAt(0),c1=next.charAt(1);
      var starts=/[A-Z0-9]/.test(c0)||(/[“"‘'(\[]/.test(c0)&&/[A-Z0-9]/.test(c1));
      if(!starts) continue;
      out.push(t.slice(start,j).trim());
      start=j+1; i=j;
    }
    var tail=t.slice(start).trim();
    if(tail) out.push(tail);
    return out.map(function(s){
      return s.split(DOT).join(".").replace(/\u0002(\d+)\u0003/g,function(m,n){return tags[+n];});
    }).filter(function(s){return s.replace(/<[^>]+>/g,"").trim().length>0;});
  }

  /* One or two short sentences per paragraph — never a wall. */
  function paragraphs(text){
    var ss=sentences(text),out=[],cur="";
    function flush(){if(cur){out.push("<p>"+cur+"</p>");cur="";}}
    ss.forEach(function(s){
      var items=listItems(s);
      if(items){
        flush();
        out.push('<ul class="explain-list">'+items.map(function(x){
          return "<li>"+cap(x.trim())+"</li>";}).join("")+"</ul>");
      }else if(!cur){cur=s;}
      else if(cur.length<110&&cur.length+s.length<=215){cur+=" "+s;}
      else{flush();cur=s;}
    });
    flush();
    return out.join("");
  }

  /* A long semicolon chain is an enumeration: show it as a list. */
  function listItems(g){
    if(g.length<75) return null;
    var parts=g.split(/;\s+/);
    if(parts.length<3) return null;
    var plain=parts.map(function(p){return p.replace(/<[^>]+>/g,"");});
    for(var i=0;i<plain.length;i++){
      if(plain[i].length<10||plain[i].length>170) return null;
    }
    var quoted=plain.filter(function(p){return p.indexOf("“")>-1||p.indexOf(":")>-1;}).length;
    if(quoted<2) return null;
    parts[parts.length-1]=parts[parts.length-1].replace(/\.\s*$/,"");
    return parts;
  }

  /* For a confidence value, the verdict itself gets its own line;
     everything after it is the reasoning, in paragraphs below. */
  function confidenceBody(text){
    var depth=0,quote=false,split=-1,splitLen=0,i,ch;
    for(i=0;i<text.length&&i<150;i++){
      ch=text.charAt(i);
      if(ch==="“") quote=true;
      else if(ch==="”") quote=false;
      else if(!quote&&ch==="(") depth++;
      else if(!quote&&ch===")") depth--;
      else if(!quote&&depth===0){
        if(text.slice(i,i+3)===" — "){split=i;splitLen=3;break;}
        if(ch===";"&&text.charAt(i+1)===" "){split=i;splitLen=2;break;}
        if(ch==="."&&text.charAt(i+1)===" "){split=i;splitLen=2;break;}
      }
    }
    if(split<3||split>72){
      var lead=text.match(/^(high|debated|low and debated|low|moderate-high|moderate)\b\s*/i);
      if(lead){
        var rest2=text.slice(lead[0].length);
        var ss=sentences(rest2);
        var first=ss.length?ss[0]:"";
        var html2='<p class="explain-value"><strong>'+cap(lead[1].toLowerCase())+"</strong>"
          +(first?" "+first:"")+"</p>";
        if(ss.length>1) html2+=paragraphs(ss.slice(1).join(" "));
        return html2;
      }
      return paragraphs(cap(text));
    }
    var value=text.slice(0,split).trim();
    var rest=text.slice(split+splitLen).trim();
    var html='<p class="explain-value"><strong>'+cap(value)+'</strong></p>';
    if(rest) html+=paragraphs(cap(rest));
    return html;
  }

  /* Other labelled blocks: a short lead-in before a dash (for
     example “historical note — …”) also stands on its own line. */
  function labelBody(text){
    var m=text.match(/^([^.;—]{3,42}) — ([\s\S]+)$/);
    if(m&&!/^(the|a|an|it|this|that|he|she|they|we|you)\b/i.test(m[1])===false){
      /* fall through: ordinary sentence, keep it whole */
    }else if(m&&m[1].split(/\s+/).length<=5){
      return '<p class="explain-value"><strong>'+cap(m[1].trim())+'</strong></p>'+paragraphs(cap(m[2].trim()));
    }
    return paragraphs(cap(text));
  }

  function block(def,text){
    var html='<div class="explain-block"><h5 class="explain-label">'+def.head+"</h5>";
    if(def.hint) html+='<p class="explain-hint">'+def.hint+"</p>";
    html+=def.confidence?confidenceBody(text):labelBody(text);
    return html+"</div>";
  }

  /* Find labelled stretches: a known label at the start, after a
     sentence, or after a dash, followed by a colon. “Meaning
     confidence” also appears without a colon (“— meaning
     confidence high; …”), so that form is recognised too. */
  function segments(text){
    var names=LABELS.map(function(d){return d.name.replace(/-/g,"\\-");}).join("|");
    var re=new RegExp("(^|[.!?][”’\"')\\]]?\\s+|;\\s+|—\\s*)("+names+")\\s*:\\s*","gi");
    var matches=[],m;
    while((m=re.exec(text))!==null){
      var def=null;
      LABELS.forEach(function(d){if(d.name===m[2].toLowerCase()) def=d;});
      matches.push({def:def,labelStart:m.index+m[1].length,segStart:re.lastIndex,
        punct:/[.!?]$/.test(m[1].trim())?m[1].trim().slice(-1):""});
    }
    if(!matches.length) return [{def:null,text:text.trim()}];
    function finish(t,punct){
      t=t.trim();
      if(!t) return t;
      if(punct&&!/[.!?…]$/.test(t)) t+=punct;
      else if(!punct&&!/[.!?…:"”’)]$/.test(t)) t+=".";
      return t;
    }
    var out=[];
    var before=finish(text.slice(0,matches[0].labelStart),matches[0].punct);
    if(before) out.push({def:null,text:before});
    matches.forEach(function(match,i){
      var segEnd=i+1<matches.length?matches[i+1].labelStart:text.length;
      var seg=finish(text.slice(match.segStart,segEnd),
        i+1<matches.length?matches[i+1].punct:"");
      out.push({def:match.def,text:seg});
    });
    return out;
  }

  window.mustardExplain=function(input){
    if(input===null||input===undefined) return "";
    var text=String(input).trim();
    if(!text) return "";
    /* plain text is escaped; the page's own inline emphasis
       (<em>, <strong>, <span>) is kept as written */
    if(!/<(em|strong|span|a)\b/i.test(text)) text=esc(text);
    /* a bold lead-in (“<strong>Claim.</strong> …” or
       “<b>Label:</b> …”) stands on its own line */
    var lead=text.match(/^<(strong|b)>([\s\S]*?)<\/\1>\s*([\s\S]+)$/);
    if(lead&&lead[2].replace(/<[^>]+>/g,"").length<=90){
      var head=lead[2].replace(/:\s*$/,"");
      return '<div class="explain"><p class="explain-lead"><strong>'+head+"</strong></p>"
        +window.mustardExplain(lead[3])+"</div>";
    }
    /* “— meaning confidence high; …” without a colon */
    text=text.replace(/\s*—\s*meaning confidence\s+(high|debated|moderate-high|low)\b\s*;\s*/gi,
      ". Meaning confidence: $1. ");
    text=text.replace(/^\.\s+/,"");
    var html=segments(text).map(function(seg){
      return seg.def?block(seg.def,seg.text):paragraphs(seg.text);
    }).join("");
    return '<div class="explain">'+html+"</div>";
  };
})();
