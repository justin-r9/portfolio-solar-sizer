"use client";
import { useEffect, useState } from 'react';
import { Joyride } from 'react-joyride';

export function MarketplaceTour() {
    const [run, setRun] = useState(false);

    useEffect(() => {
        const hasSeenTour = localStorage.getItem('iyidobi_marketplace_tour_seen');
        if (!hasSeenTour) {
            setTimeout(() => setRun(true), 0);
            localStorage.setItem('iyidobi_marketplace_tour_seen', 'true');
        }
    }, []);

    const steps: any[] = [
        {
            target: 'body',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Welcome to the Marketplace!</h3>
                    <p className="text-sm">Here, you&apos;ll find top-rated solar distributors that match your exact calculated system size.</p>
                </div>
            ),
            placement: 'center',
            disableBeacon: true,
        },
        {
            target: '.tour-step-location',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Set Your Location</h3>
                    <p className="text-sm">Choose your state so we can rank the closest vendors to you and calculate accurate transport estimates.</p>
                </div>
            ),
            placement: 'bottom',
        },
        {
            target: '.tour-step-vendor',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Verified Vendors</h3>
                    <p className="text-sm">Vendors are ranked by rating, total sales, and how close they are to you. The total quote shown dynamically includes your equipment, installation, and transport.</p>
                </div>
            ),
            placement: 'top',
        },
        {
            target: '.tour-step-chat',
            content: (
                <div className="text-left font-body">
                    <h3 className="font-bold text-lg uppercase font-display mb-2">Direct Messaging</h3>
                    <p className="text-sm">Read verified reviews or click Chat to instantly message a vendor with your system requirements.</p>
                </div>
            ),
            placement: 'top',
        }
    ];

    const handleJoyrideCallback = (data: any) => {
        const { status } = data;
        const finishedStatuses: string[] = ['finished', 'skipped'];
        if (finishedStatuses.includes(status)) {
            setRun(false);
        }
    };

    const tourStyles: any = {
        options: {
            primaryColor: '#000000',
            textColor: '#000000',
            backgroundColor: '#ffffff',
            arrowColor: '#ffffff',
            overlayColor: 'rgba(0, 0, 0, 0.7)',
        },
        tooltip: {
            borderRadius: '0px',
            border: '4px solid #000000',
            boxShadow: '8px 8px 0px 0px rgba(0,0,0,1)',
        },
        buttonNext: {
            backgroundColor: '#facc15',
            color: '#000',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            borderRadius: '0px',
            border: '2px solid #000',
            boxShadow: '2px 2px 0px 0px rgba(0,0,0,1)',
        },
        buttonBack: {
            color: '#000',
            fontWeight: 'bold',
            textTransform: 'uppercase',
        },
        buttonSkip: {
            color: '#000',
            fontWeight: 'bold',
            textTransform: 'uppercase',
        }
    };

    const joyrideProps: any = {
        steps,
        run,
        continuous: true,
        showProgress: true,
        showSkipButton: true,
        disableOverlayClose: true,
        scrollOffset: 120,
        styles: tourStyles,
    };

    return (
        <Joyride {...joyrideProps} />
    );
}
