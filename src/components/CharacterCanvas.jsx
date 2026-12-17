import React from 'react';

export const CharacterCanvas = ({
  makeupConfig,
  character,
  isBeforeMode = false,
  className = '',
  width = 380,
  height = 460
}) => {
  // If in "Before" mode, we use bare defaults without makeup
  const skin = isBeforeMode ? (character?.defaultSkin || '#fbe3d5') : (makeupConfig?.skinColor || '#fbe3d5');
  const hairStyle = makeupConfig?.hairStyle || character?.defaultHair || 'long_wavy';
  const hairColor = makeupConfig?.hairColor || character?.defaultHairColor || '#3e2723';
  const eyeColor = character?.eyeColor || '#4a2e18';

  // Makeup layers (disabled in Before mode)
  const fnd = isBeforeMode ? null : makeupConfig?.foundation;
  const cnc = isBeforeMode ? null : makeupConfig?.concealer;
  const blush = isBeforeMode ? null : makeupConfig?.blush;
  const blushPlacement = isBeforeMode ? 'apple' : (makeupConfig?.blushPlacement || 'apple');
  const eyeshadow = isBeforeMode ? null : makeupConfig?.eyeshadow;
  const eyelinerStyle = isBeforeMode ? 'none' : (makeupConfig?.eyelinerStyle || 'none');
  const eyelinerColor = isBeforeMode ? '#111' : (makeupConfig?.eyelinerColor || '#111');
  const mascara = isBeforeMode ? null : makeupConfig?.mascara;
  const eyebrowShape = isBeforeMode ? 'soft_arch' : (makeupConfig?.eyebrowShape || 'soft_arch');
  const eyebrowColor = isBeforeMode ? '#3d2b22' : (makeupConfig?.eyebrowColor || '#3d2b22');
  const highlighter = isBeforeMode ? null : makeupConfig?.highlighter;
  const lipstick = isBeforeMode ? null : makeupConfig?.lipstick;
  const accessories = isBeforeMode ? { earrings: 'none', hair: 'none' } : (makeupConfig?.accessories || {});

  // Compute subtle skin shade variations for contouring
  const skinShadow = '#d49b78';
  const skinEar = '#eec2a8';

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 400 500"
        width={width}
        height={height}
        className="w-full h-auto max-w-[420px] drop-shadow-xl transition-all duration-300"
        style={{ filter: 'drop-shadow(0 12px 25px rgba(235, 148, 175, 0.22))' }}
      >
        <defs>
          {/* Background aura gradient */}
          <radialGradient id="bgGlow" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#fff5f7" />
            <stop offset="65%" stopColor="#ffe6ee" />
            <stop offset="100%" stopColor="#ffd8e5" />
          </radialGradient>

          {/* Skin base gradient */}
          <linearGradient id="faceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={skin} />
            <stop offset="100%" stopColor={skin} stopOpacity="0.95" />
          </linearGradient>

          {/* Hair shine gradient */}
          <linearGradient id="hairHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={hairColor} />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.25" />
            <stop offset="100%" stopColor={hairColor} />
          </linearGradient>

          {/* Eyeshadow Gradient */}
          {eyeshadow && eyeshadow.id !== 'none' && (
            <linearGradient id="eyeShadowGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={eyeshadow.baseHex} stopOpacity="0.85" />
              <stop offset="60%" stopColor={eyeshadow.shimmerHex} stopOpacity="0.75" />
              <stop offset="100%" stopColor={eyeshadow.creaseHex} stopOpacity="0.6" />
            </linearGradient>
          )}

          {/* Blush Gradients */}
          {blush && blush.id !== 'none' && (
            <>
              <radialGradient id="blushRadialL" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={blush.hex} stopOpacity="0.55" />
                <stop offset="60%" stopColor={blush.hex} stopOpacity="0.25" />
                <stop offset="100%" stopColor={blush.hex} stopOpacity="0" />
              </radialGradient>
              <radialGradient id="blushRadialR" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={blush.hex} stopOpacity="0.55" />
                <stop offset="60%" stopColor={blush.hex} stopOpacity="0.25" />
                <stop offset="100%" stopColor={blush.hex} stopOpacity="0" />
              </radialGradient>
            </>
          )}

          {/* Highlighter Soft Glow */}
          {highlighter && highlighter.id !== 'none' && (
            <radialGradient id="highlighterGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={highlighter.hex} stopOpacity="0.85" />
              <stop offset="50%" stopColor={highlighter.hex} stopOpacity="0.4" />
              <stop offset="100%" stopColor={highlighter.hex} stopOpacity="0" />
            </radialGradient>
          )}

          {/* Lip Gradient & Glaze */}
          {lipstick && lipstick.id !== 'none' && (
            <radialGradient id="lipGradient" cx="50%" cy="45%" r="65%">
              <stop
                offset="0%"
                stopColor={lipstick.ombre ? lipstick.innerHex || '#a00e28' : lipstick.hex}
                stopOpacity="0.95"
              />
              <stop offset="70%" stopColor={lipstick.hex} stopOpacity="0.92" />
              <stop offset="100%" stopColor={lipstick.hex} stopOpacity="0.85" />
            </radialGradient>
          )}

          {/* Under-eye Concealer Brightener */}
          {cnc && cnc.id !== 'none' && (
            <radialGradient id="concealerGlow" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor={cnc.hex} stopOpacity="0.55" />
              <stop offset="70%" stopColor={cnc.hex} stopOpacity="0.2" />
              <stop offset="100%" stopColor={cnc.hex} stopOpacity="0" />
            </radialGradient>
          )}
        </defs>

        {/* Backdrop Frame */}
        <rect width="400" height="500" rx="28" fill="url(#bgGlow)" />
        <rect width="396" height="496" x="2" y="2" rx="26" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.8" />

        {/* 1. BACK HAIR LAYER */}
        <g id="back-hair">
          {hairStyle === 'long_wavy' && (
            <path
              d="M100 220 Q70 290 85 390 Q95 440 120 490 L80 490 Q50 370 70 240 Z
                 M300 220 Q330 290 315 390 Q305 440 280 490 L320 490 Q350 370 330 240 Z"
              fill={hairColor}
              opacity="0.9"
            />
          )}
          {hairStyle === 'space_buns' && (
            <>
              <circle cx="100" cy="110" r="38" fill={hairColor} />
              <circle cx="300" cy="110" r="38" fill={hairColor} />
            </>
          )}
          {hairStyle === 'high_ponytail' && (
            <path
              d="M210 110 Q280 120 330 230 Q350 310 340 420 Q320 340 290 220 Q245 130 210 110 Z"
              fill={hairColor}
            />
          )}
        </g>

        {/* 2. BODY & SHOULDERS */}
        <g id="body">
          {/* Neck */}
          <path d="M165 295 L165 375 Q200 385 235 375 L235 295 Z" fill={skin} />
          {/* Neck shadow */}
          <path d="M165 295 Q200 320 235 295 L235 315 Q200 335 165 315 Z" fill={skinShadow} opacity="0.3" />

          {/* Shoulders & Collar */}
          <path
            d="M95 480 Q130 385 165 375 Q200 385 235 375 Q270 385 305 480 L350 500 L50 500 Z"
            fill={skin}
          />

          {/* Cute pastel dress top */}
          <path
            d="M100 480 Q150 420 200 425 Q250 420 300 480 L330 500 L70 500 Z"
            fill="#ffc0d3"
          />
          {/* Dress lace trim */}
          <path
            d="M100 480 Q150 420 200 425 Q250 420 300 480"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="6,6"
          />
        </g>

        {/* 3. EARS */}
        <g id="ears">
          {/* Left ear */}
          <ellipse cx="120" cy="225" rx="14" ry="24" fill={skinEar} />
          <path d="M122 215 Q115 225 122 235" fill="none" stroke={skinShadow} strokeWidth="2" opacity="0.5" />
          {/* Right ear */}
          <ellipse cx="280" cy="225" rx="14" ry="24" fill={skinEar} />
          <path d="M278 215 Q285 225 278 235" fill="none" stroke={skinShadow} strokeWidth="2" opacity="0.5" />
        </g>

        {/* 4. FACE SHAPE */}
        <g id="face">
          {/* Soft oval face */}
          <path
            d="M125 180 Q118 250 145 295 Q175 330 200 332 Q225 330 255 295 Q282 250 275 180 Q270 120 200 118 Q130 120 125 180 Z"
            fill="url(#faceGradient)"
          />

          {/* Foundation Layer Tint (if active) */}
          {fnd && fnd.id !== 'none' && (
            <path
              d="M125 180 Q118 250 145 295 Q175 330 200 332 Q225 330 255 295 Q282 250 275 180 Q270 120 200 118 Q130 120 125 180 Z"
              fill={fnd.hex}
              opacity={fnd.finish === 'Dewy' ? 0.28 : 0.38}
            />
          )}

          {/* Jawline & Chin Soft Shadow */}
          <path
            d="M145 295 Q175 330 200 332 Q225 330 255 295"
            fill="none"
            stroke={skinShadow}
            strokeWidth="3"
            opacity="0.25"
          />
        </g>

        {/* 5. CONCEALER (UNDER-EYES) */}
        {cnc && cnc.id !== 'none' && (
          <g id="concealer-layer">
            <ellipse cx="160" cy="235" rx="26" ry="16" fill="url(#concealerGlow)" />
            <ellipse cx="240" cy="235" rx="26" ry="16" fill="url(#concealerGlow)" />
          </g>
        )}

        {/* 6. BLUSH ON */}
        {blush && blush.id !== 'none' && (
          <g id="blush-layer">
            {blushPlacement === 'apple' && (
              <>
                <ellipse cx="152" cy="248" rx="24" ry="16" fill="url(#blushRadialL)" />
                <ellipse cx="248" cy="248" rx="24" ry="16" fill="url(#blushRadialR)" />
              </>
            )}
            {blushPlacement === 'sunkissed' && (
              <>
                <ellipse cx="154" cy="244" rx="24" ry="15" fill="url(#blushRadialL)" />
                <ellipse cx="246" cy="244" rx="24" ry="15" fill="url(#blushRadialR)" />
                {/* Bridge of nose glow */}
                <ellipse cx="200" cy="242" rx="20" ry="10" fill="url(#blushRadialL)" opacity="0.75" />
              </>
            )}
            {blushPlacement === 'draping' && (
              <>
                <ellipse cx="140" cy="232" rx="22" ry="20" transform="rotate(-25 140 232)" fill="url(#blushRadialL)" />
                <ellipse cx="260" cy="232" rx="22" ry="20" transform="rotate(25 260 232)" fill="url(#blushRadialR)" />
              </>
            )}
          </g>
        )}

        {/* 7. EYESHADOW LAYER */}
        {eyeshadow && eyeshadow.id !== 'none' && (
          <g id="eyeshadow-layer">
            {/* Left Lid Shadow */}
            <path
              d="M136 215 Q160 196 184 215 Q160 205 136 215 Z"
              fill="url(#eyeShadowGrad)"
            />
            <path
              d="M138 214 Q160 200 182 214"
              stroke={eyeshadow.shimmerHex}
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* Right Lid Shadow */}
            <path
              d="M216 215 Q240 196 264 215 Q240 205 216 215 Z"
              fill="url(#eyeShadowGrad)"
            />
            <path
              d="M218 214 Q240 200 262 214"
              stroke={eyeshadow.shimmerHex}
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.8"
            />
          </g>
        )}

        {/* 8. EYES (EYEBALL, IRIS, PUPIL, CATCHLIGHT) */}
        <g id="eyes">
          {/* Eye whites */}
          <path d="M138 218 Q160 204 182 218 Q160 230 138 218 Z" fill="#ffffff" />
          <path d="M218 218 Q240 204 262 218 Q240 230 218 218 Z" fill="#ffffff" />

          {/* Left Iris */}
          <circle cx="160" cy="217" r="7.5" fill={eyeColor} />
          <circle cx="160" cy="217" r="4" fill="#0d0d0d" />
          <circle cx="162.5" cy="215" r="2.2" fill="#ffffff" opacity="0.95" />
          <circle cx="158" cy="219" r="1.2" fill="#ffffff" opacity="0.7" />

          {/* Right Iris */}
          <circle cx="240" cy="217" r="7.5" fill={eyeColor} />
          <circle cx="240" cy="217" r="4" fill="#0d0d0d" />
          <circle cx="242.5" cy="215" r="2.2" fill="#ffffff" opacity="0.95" />
          <circle cx="238" cy="219" r="1.2" fill="#ffffff" opacity="0.7" />

          {/* Upper eyelid crease */}
          <path d="M140 211 Q160 204 180 211" fill="none" stroke={skinShadow} strokeWidth="1.6" opacity="0.6" />
          <path d="M220 211 Q240 204 260 211" fill="none" stroke={skinShadow} strokeWidth="1.6" opacity="0.6" />

          {/* Lower lash line & Aegyo-Sal shimmer */}
          <path d="M142 221 Q160 228 178 221" fill="none" stroke="#e0b8a0" strokeWidth="1.2" opacity="0.5" />
          <path d="M222 221 Q240 228 258 221" fill="none" stroke="#e0b8a0" strokeWidth="1.2" opacity="0.5" />
        </g>

        {/* 9. EYELINER */}
        {eyelinerStyle !== 'none' && (
          <g id="eyeliner-layer">
            {/* Natural / Tightline */}
            {eyelinerStyle === 'subtle_tight' && (
              <>
                <path d="M138 217 Q160 205 182 217" fill="none" stroke={eyelinerColor} strokeWidth="1.8" strokeLinecap="round" />
                <path d="M218 217 Q240 205 262 217" fill="none" stroke={eyelinerColor} strokeWidth="1.8" strokeLinecap="round" />
              </>
            )}

            {/* Puppy Korean Eyeliner (Downturned, cute puppy eyes) */}
            {eyelinerStyle === 'puppy_korean' && (
              <>
                <path d="M138 217 Q160 204 182 217 Q186 220 188 222" fill="none" stroke={eyelinerColor} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M218 217 Q240 204 262 217 Q266 220 268 222" fill="none" stroke={eyelinerColor} strokeWidth="2.4" strokeLinecap="round" />
              </>
            )}

            {/* Classic Winged Cat Eye */}
            {eyelinerStyle === 'classic_wing' && (
              <>
                <path d="M138 217 Q160 204 182 216 L189 211" fill="none" stroke={eyelinerColor} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M218 217 Q240 204 262 216 L269 211" fill="none" stroke={eyelinerColor} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </>
            )}

            {/* Dramatic Siren Wing */}
            {eyelinerStyle === 'dramatic_siren' && (
              <>
                <path d="M134 218 L138 217 Q160 202 182 216 L194 207 L185 218 Z" fill={eyelinerColor} />
                <path d="M218 217 Q240 202 262 216 L274 207 L265 218 Z" fill={eyelinerColor} />
              </>
            )}
          </g>
        )}

        {/* 10. MASCARA & LASHES */}
        {mascara && mascara.id !== 'none' && (
          <g id="mascara-lashes" stroke="#111" strokeLinecap="round">
            {/* Left lashes */}
            <line x1="145" y1="214" x2="142" y2="206" strokeWidth={mascara.intensity > 1 ? "2.2" : "1.4"} />
            <line x1="153" y1="210" x2="151" y2="201" strokeWidth={mascara.intensity > 1 ? "2.2" : "1.4"} />
            <line x1="161" y1="209" x2="161" y2="199" strokeWidth={mascara.intensity > 1 ? "2.5" : "1.6"} />
            <line x1="169" y1="210" x2="171" y2="201" strokeWidth={mascara.intensity > 1 ? "2.2" : "1.4"} />
            <line x1="177" y1="214" x2="182" y2="206" strokeWidth={mascara.intensity > 1 ? "2.4" : "1.5"} />

            {/* Right lashes */}
            <line x1="223" y1="214" x2="218" y2="206" strokeWidth={mascara.intensity > 1 ? "2.4" : "1.5"} />
            <line x1="231" y1="210" x2="229" y2="201" strokeWidth={mascara.intensity > 1 ? "2.2" : "1.4"} />
            <line x1="239" y1="209" x2="239" y2="199" strokeWidth={mascara.intensity > 1 ? "2.5" : "1.6"} />
            <line x1="247" y1="210" x2="249" y2="201" strokeWidth={mascara.intensity > 1 ? "2.2" : "1.4"} />
            <line x1="255" y1="214" x2="258" y2="206" strokeWidth={mascara.intensity > 1 ? "2.2" : "1.4"} />

            {/* Extra drama for volume doll & falsies */}
            {mascara.intensity >= 2 && (
              <>
                <line x1="179" y1="215" x2="186" y2="204" strokeWidth="2.2" />
                <line x1="221" y1="215" x2="214" y2="204" strokeWidth="2.2" />
              </>
            )}
          </g>
        )}

        {/* 11. EYEBROWS */}
        <g id="eyebrows" stroke={eyebrowColor} strokeLinecap="round" fill="none">
          {eyebrowShape === 'straight_korean' && (
            <>
              <path d="M136 195 Q158 193 182 195" strokeWidth="4.2" opacity="0.88" />
              <path d="M218 195 Q242 193 264 195" strokeWidth="4.2" opacity="0.88" />
            </>
          )}

          {eyebrowShape === 'soft_arch' && (
            <>
              <path d="M136 196 Q160 190 182 196" strokeWidth="4" opacity="0.9" />
              <path d="M218 196 Q240 190 264 196" strokeWidth="4" opacity="0.9" />
            </>
          )}

          {eyebrowShape === 'high_arch' && (
            <>
              <path d="M136 197 Q158 186 182 195" strokeWidth="4.5" opacity="0.95" />
              <path d="M218 195 Q242 186 264 197" strokeWidth="4.5" opacity="0.95" />
            </>
          )}

          {eyebrowShape === 'feathered' && (
            <>
              <path d="M136 196 Q160 191 182 195" strokeWidth="3.6" strokeDasharray="3,1" opacity="0.92" />
              <path d="M218 195 Q240 191 264 196" strokeWidth="3.6" strokeDasharray="3,1" opacity="0.92" />
            </>
          )}
        </g>

        {/* 12. NOSE */}
        <g id="nose">
          {/* Nose bridge soft shading */}
          <path d="M196 215 L196 248 Q200 254 204 248" fill="none" stroke={skinShadow} strokeWidth="1.8" opacity="0.45" />
          {/* Nose nostrils */}
          <ellipse cx="193" cy="254" rx="2.5" ry="1.5" fill={skinShadow} opacity="0.6" />
          <ellipse cx="207" cy="254" rx="2.5" ry="1.5" fill={skinShadow} opacity="0.6" />
          <path d="M196 254 Q200 257 204 254" fill="none" stroke={skinShadow} strokeWidth="1.8" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* 13. HIGHLIGHTER */}
        {highlighter && highlighter.id !== 'none' && (
          <g id="highlighter-glow">
            {/* Cheekbone glow left */}
            <ellipse cx="140" cy="235" rx="14" ry="7" transform="rotate(-15 140 235)" fill="url(#highlighterGlow)" />
            {/* Cheekbone glow right */}
            <ellipse cx="260" cy="235" rx="14" ry="7" transform="rotate(15 260 235)" fill="url(#highlighterGlow)" />
            {/* Nose bridge & tip highlighter dot */}
            <ellipse cx="200" cy="235" rx="2.5" ry="8" fill="#ffffff" opacity="0.75" />
            <circle cx="200" cy="252" r="3" fill="#ffffff" opacity="0.85" />
            {/* Cupids bow dot */}
            <circle cx="200" cy="272" r="2.5" fill="#ffffff" opacity="0.75" />
            {/* Inner eye sparkle */}
            <circle cx="178" cy="217" r="1.5" fill="#ffffff" opacity="0.85" />
            <circle cx="222" cy="217" r="1.5" fill="#ffffff" opacity="0.85" />
          </g>
        )}

        {/* 14. LIPS & MOUTH */}
        <g id="lips">
          {/* Natural or colored lips */}
          {(!lipstick || lipstick.id === 'none') ? (
            // Bare natural soft lips
            <g>
              {/* Upper lip */}
              <path
                d="M182 278 Q192 273 200 275 Q208 273 218 278 Q200 280 182 278 Z"
                fill="#e89f9b"
                opacity="0.8"
              />
              {/* Lower lip */}
              <path
                d="M182 278 Q200 293 218 278 Q200 281 182 278 Z"
                fill="#df908c"
                opacity="0.85"
              />
              {/* Lip separation line */}
              <path d="M182 278 Q200 281 218 278" fill="none" stroke="#ba6863" strokeWidth="1.2" />
            </g>
          ) : (
            // Formulated lipstick
            <g>
              {/* Upper lip with defined Cupid's bow */}
              <path
                d="M180 278 Q191 271 200 274 Q209 271 220 278 Q200 281 180 278 Z"
                fill="url(#lipGradient)"
              />
              {/* Lower lip */}
              <path
                d="M180 278 Q200 296 220 278 Q200 282 180 278 Z"
                fill="url(#lipGradient)"
              />
              {/* Middle crease */}
              <path d="M180 278 Q200 282 220 278" fill="none" stroke="#500b17" strokeWidth="1.2" opacity="0.5" />

              {/* Glossy / Glaze Highlights */}
              {(lipstick.finish === 'Glossy' || lipstick.finish === 'Ombre') && (
                <>
                  <ellipse cx="200" cy="287" rx="9" ry="3.2" fill="#ffffff" opacity="0.65" />
                  <ellipse cx="192" cy="275" rx="3.5" ry="1.4" fill="#ffffff" opacity="0.5" />
                  <ellipse cx="208" cy="275" rx="3.5" ry="1.4" fill="#ffffff" opacity="0.5" />
                </>
              )}
            </g>
          )}
        </g>

        {/* 15. FRONT HAIR LAYER */}
        <g id="front-hair">
          {hairStyle === 'long_wavy' && (
            <g fill={hairColor}>
              {/* Crown & Parting */}
              <path d="M125 180 Q120 120 200 115 Q280 120 275 180 Q250 135 200 138 Q150 135 125 180 Z" />
              {/* Left front cascading wave */}
              <path d="M125 180 Q110 240 125 310 Q140 370 125 440 Q110 360 100 260 Q110 200 125 180 Z" />
              {/* Right front cascading wave */}
              <path d="M275 180 Q290 240 275 310 Q260 370 275 440 Q290 360 300 260 Q290 200 275 180 Z" />
            </g>
          )}

          {hairStyle === 'bob_bangs' && (
            <g fill={hairColor}>
              {/* Full front bangs */}
              <path d="M125 180 Q120 115 200 112 Q280 115 275 180 Q260 170 200 172 Q140 170 125 180 Z" />
              {/* Left side bob curve */}
              <path d="M125 178 Q115 240 135 285 Q115 260 110 210 Z" />
              {/* Right side bob curve */}
              <path d="M275 178 Q285 240 265 285 Q285 260 290 210 Z" />
            </g>
          )}

          {hairStyle === 'high_ponytail' && (
            <g fill={hairColor}>
              <path d="M126 185 Q120 120 200 115 Q280 120 274 185 Q250 140 200 142 Q150 140 126 185 Z" />
              {/* Sleek edge tendrils */}
              <path d="M132 195 Q130 225 133 245" stroke={hairColor} strokeWidth="2.5" fill="none" />
              <path d="M268 195 Q270 225 267 245" stroke={hairColor} strokeWidth="2.5" fill="none" />
            </g>
          )}

          {hairStyle === 'updo_bun' && (
            <g fill={hairColor}>
              {/* Top bun */}
              <circle cx="200" cy="95" r="42" />
              {/* Crown */}
              <path d="M125 185 Q120 120 200 116 Q280 120 275 185 Q250 140 200 142 Q150 140 125 185 Z" />
              {/* Soft side curls hanging */}
              <path d="M128 200 Q122 240 130 275" stroke={hairColor} strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M272 200 Q278 240 270 275" stroke={hairColor} strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
          )}

          {hairStyle === 'space_buns' && (
            <g fill={hairColor}>
              <path d="M126 185 Q120 120 200 116 Q280 120 274 185 Q245 142 200 145 Q155 142 126 185 Z" />
              {/* Cute front curtain bangs */}
              <path d="M150 150 Q165 175 170 190" stroke={hairColor} strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M250 150 Q235 175 230 190" stroke={hairColor} strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
          )}

          {hairStyle === 'straight_sleek' && (
            <g fill={hairColor}>
              <path d="M125 180 Q120 115 200 112 Q280 115 275 180 Q250 135 200 138 Q150 135 125 180 Z" />
              {/* Left sleek sheet */}
              <path d="M125 180 L115 420 L135 420 L135 240 Z" />
              {/* Right sleek sheet */}
              <path d="M275 180 L285 420 L265 420 L265 240 Z" />
            </g>
          )}
        </g>

        {/* 16. ACCESSORIES LAYER (EARRINGS & HAIR CLIPS) */}
        <g id="accessories-layer">
          {/* EARRINGS */}
          {accessories.earrings === 'ear_pearl' && (
            <>
              <circle cx="120" cy="248" r="6" fill="#fdfbf7" stroke="#e0dcd3" strokeWidth="1" />
              <circle cx="280" cy="248" r="6" fill="#fdfbf7" stroke="#e0dcd3" strokeWidth="1" />
            </>
          )}

          {accessories.earrings === 'ear_gold_hoops' && (
            <>
              <circle cx="118" cy="250" r="11" fill="none" stroke="#f1c40f" strokeWidth="2.8" />
              <circle cx="282" cy="250" r="11" fill="none" stroke="#f1c40f" strokeWidth="2.8" />
            </>
          )}

          {accessories.earrings === 'ear_crystal_studs' && (
            <>
              <polygon points="120,244 124,248 120,252 116,248" fill="#e0f7fa" stroke="#4dd0e1" strokeWidth="1.2" />
              <polygon points="280,244 284,248 280,252 276,248" fill="#e0f7fa" stroke="#4dd0e1" strokeWidth="1.2" />
            </>
          )}

          {accessories.earrings === 'ear_chandelier' && (
            <g fill="#ffe082" stroke="#ffb300" strokeWidth="1">
              {/* Left chandelier */}
              <polygon points="120,244 125,250 115,250" />
              <circle cx="114" cy="258" r="2.5" fill="#e1f5fe" />
              <circle cx="120" cy="262" r="3.2" fill="#e1f5fe" />
              <circle cx="126" cy="258" r="2.5" fill="#e1f5fe" />

              {/* Right chandelier */}
              <polygon points="280,244 285,250 275,250" />
              <circle cx="274" cy="258" r="2.5" fill="#e1f5fe" />
              <circle cx="280" cy="262" r="3.2" fill="#e1f5fe" />
              <circle cx="286" cy="258" r="2.5" fill="#e1f5fe" />
            </g>
          )}

          {/* HAIR ACCESSORIES */}
          {accessories.hair === 'clip_pearl_pin' && (
            <g>
              <line x1="240" y1="145" x2="275" y2="155" stroke="#f1c40f" strokeWidth="3" strokeLinecap="round" />
              <circle cx="245" cy="147" r="4.5" fill="#ffffff" />
              <circle cx="258" cy="151" r="5" fill="#ffffff" />
              <circle cx="270" cy="154" r="4.5" fill="#ffffff" />
            </g>
          )}

          {accessories.hair === 'clip_flower_blossom' && (
            <g transform="translate(130, 140)">
              {/* Sakura blossom */}
              <circle cx="0" cy="-6" r="6" fill="#ffb7c5" />
              <circle cx="6" cy="0" r="6" fill="#ffb7c5" />
              <circle cx="0" cy="6" r="6" fill="#ffb7c5" />
              <circle cx="-6" cy="0" r="6" fill="#ffb7c5" />
              <circle cx="0" cy="0" r="4" fill="#fff176" />
            </g>
          )}

          {accessories.hair === 'clip_pink_bow' && (
            <g transform="translate(255, 145)">
              <polygon points="0,0 -16,-10 -16,10" fill="#ff80ab" />
              <polygon points="0,0 16,-10 16,10" fill="#ff80ab" />
              <circle cx="0" cy="0" r="5" fill="#f50057" />
            </g>
          )}

          {accessories.hair === 'clip_crystal_tiara' && (
            <g transform="translate(200, 114)">
              {/* Princess Tiara Sparkle */}
              <path
                d="M-50,0 Q0,-8 50,0 L35,-22 L20,-8 L0,-32 L-20,-8 L-35,-22 Z"
                fill="url(#hairHighlight)"
                stroke="#ffd700"
                strokeWidth="2.2"
              />
              <circle cx="0" cy="-30" r="3.5" fill="#e0f7fa" stroke="#4dd0e1" strokeWidth="1" />
              <circle cx="-35" cy="-20" r="2.5" fill="#e0f7fa" />
              <circle cx="35" cy="-20" r="2.5" fill="#e0f7fa" />
            </g>
          )}
        </g>
      </svg>

      {/* Mode Badge indicator */}
      {isBeforeMode && (
        <div className="absolute top-4 left-4 bg-gray-900/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/20">
          Before Makeup (Wajah Asli)
        </div>
      )}
    </div>
  );
};
