<?php

namespace App\Http\Controllers;

use App\Models\Tour;
use App\Models\Traveler;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Response;

class InvoiceController extends Controller
{
    /**
     * Generate and stream a PDF invoice for the given traveler.
     */
    public function generateTravelerInvoice(Tour $tour, Traveler $traveler): Response
    {
        // Eager-load the tour's parent travel so the Blade view can access it
        $tour->load('travel');

        $pdf = Pdf::loadView('pdf.traveler_invoice', [
            'traveler' => $traveler,
            'tour'     => $tour,
        ]);

        $pdf->setPaper('A4', 'portrait');

        $filename = 'facture_' . strtolower(str_replace(' ', '_', $traveler->full_name)) . '_' . now()->format('Ymd') . '.pdf';

        return $pdf->download($filename);
    }
}
