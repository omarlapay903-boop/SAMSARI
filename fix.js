const fs=require('fs');
let c=fs.readFileSync('components/ArtisanCard.tsx','utf8');
c=c.replace('            </div>\n        </div>\n    </Link>', '            </div>\n          </div>\n        </div>\n      </div>\n    </Link>');
fs.writeFileSync('components/ArtisanCard.tsx', c);
console.log('done');
