content = open("Header.bak.tsx","r",encoding="utf-8").read()
content = content.replace(
    '<Hammer className="w-6 h-6 text-gold" />',
    '<Hammer className="w-6 h-6" style={{ color: "#f5e8e0" }} />'
)
content = content.replace(
    '<span className="text-xl font-playfair font-bold text-gold">Samsari</span>',
    '<span className="text-xl font-playfair font-bold" style={{ color: "#f5e8e0" }}>Samsari</span>'
)
content = content.replace(
    '          </div>\n      </div>\n\n      {mobileOpen',
    '          </div>\n        </div>\n      </div>\n\n      {mobileOpen'
)
open("Header.tsx","w",encoding="utf-8").write(content)
print("fixed")
