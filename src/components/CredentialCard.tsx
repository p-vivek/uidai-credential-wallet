import type { Credential } from '../types/credential';
import SecureDataMask from './SecureDataMask';

interface Props {
  credential: Credential;
}

const iconByType: Record<Credential['type'], string> = {
  identity: '🪪',
  address: '🏠',
  kyc: '🛡️'
};

export default function CredentialCard({ credential }: Props) {
  return (
    <article className="credential-card">
      <div className="credential-card__top">
        <div className="credential-icon" aria-hidden="true">{iconByType[credential.type]}</div>
        <span className={`status status--${credential.status}`}>
          {credential.status === 'verified' ? 'Verified' : credential.status === 'pending' ? 'Pending' : 'Expired'}
        </span>
      </div>
      <h2>{credential.title}</h2>
      <p className="credential-card__issuer">{credential.issuer}</p>
      <p className="credential-card__description">{credential.description}</p>
      <div className="credential-card__data">
        <span className="data-label">Credential holder</span>
        <strong>{credential.holderName}</strong>
        <span className="data-label">Sensitive data</span>
        <SecureDataMask
          value={credential.sensitiveIdentifier}
          maskedValue={credential.maskedIdentifier}
          label={`${credential.title} sensitive data`}
        />
      </div>
      <div className="credential-card__footer">
        <span>Issued {new Date(`${credential.issuedAt}T00:00:00`).toLocaleDateString()}</span>
        <span className="credential-id">{credential.id}</span>
      </div>
    </article>
  );
}