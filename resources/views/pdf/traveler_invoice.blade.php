<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8" />
    <title>Fiche d'Inscription — {{ $traveler->full_name }}</title>
    <style>
        @page { margin: 11mm 14mm 11mm 14mm; size: A4 portrait; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
            font-family: 'DejaVu Serif', Georgia, serif;
            font-size: 9.5pt;
            color: #2a2218;
            background: #fff;
            line-height: 1.4;
        }

        /* ── Outer border frame ── */
        .page-frame {
            border: 2px solid #C8921A;
            padding: 14px 20px 16px;
            position: relative;
        }
        .page-frame::before {
            content: "";
            position: absolute;
            top: 4px; right: 4px; bottom: 4px; left: 4px;
            border: 0.5px solid #C8921A;
            pointer-events: none;
        }

        /* ── Agency header ── */
        .agency-header {
            text-align: center;
            padding-bottom: 7px;
            margin-bottom: 7px;
        }
        .agency-name { font-size: 22pt; letter-spacing: 2px; }
        .agency-name span.serif { font-weight: 700; color: #2a2218; }
        .agency-name span.gold  { font-style: italic; font-weight: 400; color: #C8921A; }
        .agency-sub {
            font-size: 7pt;
            letter-spacing: 4px;
            color: #6a5a3a;
            text-transform: uppercase;
            margin-top: 1px;
        }
        .header-divider {
            margin: 5px auto;
            width: 50px;
            border: none;
            border-top: 1.5px solid #C8921A;
        }
        .doc-title {
            font-size: 13pt;
            font-style: italic;
            color: #2a2218;
            letter-spacing: 1px;
            margin-top: 2px;
        }

        /* ── Section labels ── */
        .section-label {
            font-family: 'DejaVu Sans', Arial, sans-serif;
            font-size: 7pt;
            font-weight: 700;
            color: #C8921A;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            margin-bottom: 5px;
            margin-top: 10px;
            padding-bottom: 2px;
            border-bottom: 1px solid #e0d4b0;
        }

        /* ── Field grid (table-based for DomPDF) ── */
        .field-row {
            display: table;
            width: 100%;
            margin-bottom: 0;
        }
        .field-row.three .field-cell { width: 33.33%; }
        .field-row.two   .field-cell { width: 50%; }
        .field-row.one   .field-cell { width: 100%; }
        .field-cell {
            display: table-cell;
            padding: 0 8px 0 0;
            vertical-align: top;
        }
        .field-label {
            font-family: 'DejaVu Sans', Arial, sans-serif;
            font-size: 6pt;
            color: #8a7a5a;
            letter-spacing: 0.8px;
            text-transform: uppercase;
        }
        .field-value {
            font-size: 9pt;
            color: #1a1210;
            padding: 2px 0 3px;
            border-bottom: 0.75px solid #c8b88a;
            min-height: 16px;
        }
        .mt { margin-top: 6px; }

        /* ── Terms block ── */
        .terms-box {
            background: #faf6ed;
            border: 1px solid #ddd0a8;
            padding: 7px 10px;
            margin-top: 6px;
        }
        .terms-symbol {
            text-align: center;
            font-size: 12pt;
            color: #C8921A;
            margin-bottom: 2px;
        }
        .terms-title {
            text-align: center;
            font-family: 'DejaVu Sans', Arial, sans-serif;
            font-size: 7pt;
            font-weight: 700;
            color: #C8921A;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            margin-bottom: 5px;
        }
        .terms-grid {
            display: table;
            width: 100%;
        }
        .terms-col {
            display: table-cell;
            width: 50%;
            vertical-align: top;
            padding-right: 10px;
        }
        .terms-col:last-child { padding-right: 0; }
        .term-item { margin-bottom: 4px; }
        .term-heading {
            font-family: 'DejaVu Sans', Arial, sans-serif;
            font-size: 7.5pt;
            font-weight: 700;
            color: #2a2218;
            margin-bottom: 1px;
        }
        .term-body {
            font-size: 7pt;
            color: #4a3c28;
            line-height: 1.45;
        }

        /* ── Punctuality warning ── */
        .warning-box {
            background: #fdf5e6;
            border: 1px solid #ddd0a8;
            border-left: 3px solid #C8921A;
            padding: 6px 10px;
            margin-top: 6px;
        }
        .warning-title {
            font-family: 'DejaVu Sans', Arial, sans-serif;
            font-size: 7.5pt;
            font-weight: 700;
            color: #2a2218;
            margin-bottom: 2px;
        }
        .warning-title::before { content: "■ "; color: #C8921A; }
        .warning-body { font-size: 7pt; color: #4a3c28; line-height: 1.45; }

        /* ── Acceptance checkbox ── */
        .acceptance {
            margin-top: 8px;
            font-size: 7.5pt;
            color: #2a2218;
        }
        .acceptance-box {
            display: inline-block;
            width: 9px;
            height: 9px;
            border: 1px solid #888;
            vertical-align: middle;
            margin-right: 5px;
        }

        /* ── Signature row (table layout) ── */
        .sig-section {
            margin-top: 10px;
            padding-top: 8px;
            border-top: 1px solid #e0d4b0;
        }
        .sig-row   { display: table; width: 100%; }
        .sig-cell  { display: table-cell; width: 50%; vertical-align: top; }
        .sig-cell:last-child { text-align: right; }
        .sig-label {
            font-family: 'DejaVu Sans', Arial, sans-serif;
            font-size: 6pt;
            color: #8a7a5a;
            letter-spacing: 1px;
            text-transform: uppercase;
            margin-bottom: 3px;
        }
        .sig-box {
            border: 0.75px solid #c8b88a;
            height: 38px;
            width: 170px;
            background: #fefcf7;
        }
        .sig-name {
            font-style: italic;
            color: #C8921A;
            font-size: 9pt;
            text-align: center;
            margin-top: 3px;
        }
        .sig-note {
            font-size: 6pt;
            color: #8a7a5a;
            text-align: center;
            margin-top: 2px;
            max-width: 200px;
            float: right;
        }

        /* ── Stamp circle ── */
        .stamp {
            display: inline-block;
            width: 64px;
            height: 64px;
            border: 2px solid #C8921A;
            border-radius: 50%;
            text-align: center;
            padding-top: 10px;
        }
        .stamp-line1 { font-family: 'DejaVu Sans'; font-size: 5.5pt; font-weight: 700; color: #C8921A; letter-spacing: 1px; }
        .stamp-line2 { font-size: 5pt; color: #4a3c28; }

        /* ── Footer: date only ── */
        .footer {
            margin-top: 8px;
            padding-top: 5px;
            border-top: 0.75px solid #e0d4b0;
            font-size: 7pt;
            color: #8a7a5a;
        }
    </style>
</head>
<body>
<div class="page-frame">

    {{-- ── 1. Agency header ── --}}
    <div class="agency-header">
        <div class="agency-name">
            <span class="serif">Travel &nbsp;</span><span class="gold">Agency</span>
        </div>
        <div class="agency-sub">Voyages &amp; Découvertes — Maroc</div>
        <hr class="header-divider"/>
        <div class="doc-title">Fiche d'Inscription au Circuit</div>
    </div>

    {{-- ── 2. Participant info ── --}}
    <div class="section-label">Informations du Participant</div>

    @php
        $parts  = explode(' ', trim($traveler->full_name));
        $prenom = count($parts) > 1 ? array_pop($parts) : '';
        $nom    = implode(' ', $parts) ?: $traveler->full_name;
    @endphp

    <div class="field-row two">
        <div class="field-cell">
            <div class="field-label">Nom</div>
            <div class="field-value">{{ strtoupper($nom) }}</div>
        </div>
        <div class="field-cell">
            <div class="field-label">Prénom</div>
            <div class="field-value">{{ ucfirst(strtolower($prenom)) }}</div>
        </div>
    </div>

    <div class="field-row two mt">
        <div class="field-cell">
            <div class="field-label">Adresse Email</div>
            <div class="field-value">{{ $traveler->email }}</div>
        </div>
        <div class="field-cell">
            <div class="field-label">N° CIN / Passeport</div>
            <div class="field-value">{{ strtoupper($traveler->cin) }}</div>
        </div>
    </div>

    @if ($traveler->phone)
    <div class="field-row two mt">
        <div class="field-cell">
            <div class="field-label">Téléphone</div>
            <div class="field-value">{{ $traveler->phone }}</div>
        </div>
        <div class="field-cell">
            <div class="field-label">Référence Dossier</div>
            <div class="field-value" style="font-size:7.5pt;color:#8a7a5a;">{{ strtoupper(substr($traveler->id, 0, 8)) }}</div>
        </div>
    </div>
    @else
    <div class="field-row one mt">
        <div class="field-cell">
            <div class="field-label">Référence Dossier</div>
            <div class="field-value" style="font-size:7.5pt;color:#8a7a5a;">{{ strtoupper(substr($traveler->id, 0, 8)) }}</div>
        </div>
    </div>
    @endif

    {{-- ── 3. Circuit details ── --}}
    <div class="section-label">Détails du Circuit</div>

    <div class="field-row{{ $tour->travel ? ' two' : ' one' }}">
        <div class="field-cell">
            <div class="field-label">Nom du Circuit</div>
            <div class="field-value">{{ $tour->name }}</div>
        </div>
        @if ($tour->travel)
        <div class="field-cell">
            <div class="field-label">Voyage</div>
            <div class="field-value">{{ $tour->travel->name }}</div>
        </div>
        @endif
    </div>

    <div class="field-row three mt">
        <div class="field-cell">
            <div class="field-label">Date de Début</div>
            <div class="field-value">{{ \Carbon\Carbon::parse($tour->start_date)->format('d/m/Y') }}</div>
        </div>
        <div class="field-cell">
            <div class="field-label">Date de Fin</div>
            <div class="field-value">{{ \Carbon\Carbon::parse($tour->end_date)->format('d/m/Y') }}</div>
        </div>
        <div class="field-cell">
            <div class="field-label">Horaire de Départ</div>
            <div class="field-value">{{ $tour->start_time ? \Illuminate\Support\Str::substr($tour->start_time, 0, 5) : '—' }}</div>
        </div>
    </div>

    <div class="field-row two mt">
        <div class="field-cell">
            <div class="field-label">Prix par Personne</div>
            <div class="field-value">{{ number_format($tour->price, 2) }} MAD</div>
        </div>
        @if ($tour->travel)
        <div class="field-cell">
            <div class="field-label">Durée</div>
            <div class="field-value">
                {{ $tour->travel->number_of_days }} jour{{ $tour->travel->number_of_days > 1 ? 's' : '' }}
                @php $nights = $tour->travel->number_of_nights ?? ($tour->travel->number_of_days - 1); @endphp
                / {{ $nights }} nuit{{ $nights > 1 ? 's' : '' }}
            </div>
        </div>
        @endif
    </div>

    {{-- ── 4. Terms & conditions (2-column layout to save vertical space) ── --}}
    <div class="section-label">Termes &amp; Conditions de Participation</div>

    <div class="terms-box">
        <div class="terms-symbol">§</div>
        <div class="terms-title">Conditions Générales de Participation</div>
        <div class="terms-grid">
            <div class="terms-col">
                <div class="term-item">
                    <div class="term-heading">1. Réservation &amp; Paiement</div>
                    <div class="term-body">Toute réservation est définitive dès réception de l'acompte. Le solde doit être réglé au plus tard 7 jours avant le départ. TravelAgency se réserve le droit d'annuler en cas de non-paiement.</div>
                </div>
                <div class="term-item">
                    <div class="term-heading">2. Annulation &amp; Remboursement</div>
                    <div class="term-body">Toute annulation doit être notifiée par écrit. Des frais d'annulation seront appliqués selon le délai de notification avant le départ.</div>
                </div>
            </div>
            <div class="terms-col">
                <div class="term-item">
                    <div class="term-heading">3. Responsabilité</div>
                    <div class="term-body">TravelAgency ne peut être tenu responsable des retards causés par des événements indépendants de sa volonté (météo, grèves, force majeure, etc.).</div>
                </div>
                <div class="term-item">
                    <div class="term-heading">4. Documents de Voyage</div>
                    <div class="term-body">Le participant est seul responsable de la validité de ses documents d'identité et de tout visa requis.</div>
                </div>
            </div>
        </div>
    </div>

    <div class="warning-box">
        <div class="warning-title">Ponctualité Obligatoire :</div>
        <div class="warning-body">Toute personne arrivant en retard à l'heure de départ ne pourra prétendre à aucun remboursement ni prise en charge ultérieure. Aucune exception ne sera accordée.</div>
    </div>

    {{-- ── 5. Acceptance checkbox ── --}}
    <div class="acceptance">
        <span class="acceptance-box"></span>
        J'ai lu et j'accepte les Termes &amp; Conditions de TravelAgency, notamment la clause de ponctualité.
    </div>

    {{-- ── 6. Signature & stamp ── --}}
    <div class="section-label">Signatures &amp; Cachet Officiel</div>

    <div class="sig-section">
        <div class="sig-row">
            <div class="sig-cell">
                <div class="sig-label">Signature du Client</div>
                <div class="sig-box"></div>
            </div>
            <div class="sig-cell">
                <div class="sig-label">Cachet de l'Agence</div>
                <div class="stamp">
                    <div class="stamp-line1">TRAVEL AGENCY</div>
                    <div class="stamp-line2">OFFICIEL</div>
                    <div class="stamp-line2">MAROC</div>
                </div>
                <div class="sig-name">TravelAgency</div>
                <div class="sig-note">Ce document constitue un contrat entre le participant et l'agence — Toute copie non signée est sans valeur juridique.</div>
            </div>
        </div>
    </div>

    {{-- ── 7. Footer: date only (no navigation link) ── --}}
    <div class="footer">Date : {{ now()->format('d/m/Y') }}</div>

</div>
</body>
</html>
